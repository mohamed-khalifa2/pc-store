"use server";

import { revalidateTag, updateTag } from "next/cache";

import { CHECKOUT_COPY } from "@/features/checkout/config/copy";
import { SHIPPING_KEYS } from "@/features/checkout/config/shipping-keys";
import { checkoutFormSchema, parseCartInput } from "@/features/checkout/schemas/checkout";
import type { CheckoutState } from "@/features/checkout/lib/checkout-state";
import { checkoutFormValue } from "@/features/checkout/lib/form-data";
import { fieldError, validationError } from "@/features/checkout/lib/field-errors";
import { saveOrderPayment } from "@/features/checkout/lib/order-payment";
import { callPlaceOrderRpc, type PlaceOrderResult } from "@/features/checkout/lib/place-order-rpc";
import { priceCartItems } from "@/features/checkout/lib/pricing";
import { readCheckoutValues } from "@/features/checkout/lib/read-checkout-values";
import { getPaymentProvider } from "@/features/checkout/payments";
import type { PaymentResult } from "@/features/checkout/payments/types";
import { grantOrderAccess } from "@/features/orders/lib/order-access";
import { getProductsByIds } from "@/features/products/queries/get-products-by-ids";
import { CACHE_TAGS, CHECKOUT_FIELDS, PAYMENT_STATUS, type PaymentStatus } from "@/lib/constants";
import type { Json } from "@/lib/supabase/types";

function paymentStatus(payment: PaymentResult | null): PaymentStatus {
  if (!payment) {
    return PAYMENT_STATUS.failed;
  }

  return payment.kind === "redirect" ? PAYMENT_STATUS.pending : PAYMENT_STATUS.unpaid;
}

export async function placeOrder(
  _previous: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  const values = readCheckoutValues(formData);
  const parsed = checkoutFormSchema.safeParse({
    ...values,
    [CHECKOUT_FIELDS.items]: checkoutFormValue(formData, CHECKOUT_FIELDS.items),
  });

  if (!parsed.success) {
    return { ...validationError(parsed.error), values };
  }

  const items = parseCartInput(parsed.data[CHECKOUT_FIELDS.items]);
  if (!items || items.length === 0) {
    return fieldError(CHECKOUT_FIELDS.items, CHECKOUT_COPY.cartEmpty, values);
  }

  const products = await getProductsByIds(items.map((item) => item.productId));
  const pricing = priceCartItems(items, products);
  if (!pricing.ok) {
    return fieldError(CHECKOUT_FIELDS.items, pricing.message, values);
  }

  const provider = getPaymentProvider(parsed.data[CHECKOUT_FIELDS.paymentProvider]);
  if (!provider?.isAvailable()) {
    return fieldError(CHECKOUT_FIELDS.paymentProvider, CHECKOUT_COPY.paymentUnavailable, values);
  }

  const email = parsed.data[CHECKOUT_FIELDS.email];
  const shippingAddress: Json = {
    [SHIPPING_KEYS.fullName]: parsed.data[CHECKOUT_FIELDS.fullName],
    [SHIPPING_KEYS.phone]: parsed.data[CHECKOUT_FIELDS.phone],
    [SHIPPING_KEYS.governorate]: parsed.data[CHECKOUT_FIELDS.governorate],
    [SHIPPING_KEYS.city]: parsed.data[CHECKOUT_FIELDS.city],
    [SHIPPING_KEYS.address]: parsed.data[CHECKOUT_FIELDS.address],
    [SHIPPING_KEYS.notes]: parsed.data[CHECKOUT_FIELDS.notes],
  };
  const rpcItems: Json = pricing.items.map((item) => ({
    product_id: item.productId,
    quantity: item.quantity,
  }));

  let result: PlaceOrderResult;
  try {
    result = await callPlaceOrderRpc({
      p_user_id: null,
      p_items: rpcItems,
      p_shipping_address: shippingAddress,
      p_customer_email: email,
      p_customer_phone: parsed.data[CHECKOUT_FIELDS.phone],
    });
  } catch {
    return { ok: false, message: CHECKOUT_COPY.placeOrderError, fieldErrors: {}, values };
  }

  let payment: PaymentResult | null = null;
  try {
    payment = await provider.pay({
      orderId: result.order_id,
      orderNumber: result.order_number,
      totalEgp: pricing.totalEgp,
      customerEmail: email,
      billing: {
        fullName: parsed.data[CHECKOUT_FIELDS.fullName],
        phone: parsed.data[CHECKOUT_FIELDS.phone],
        governorate: parsed.data[CHECKOUT_FIELDS.governorate],
        city: parsed.data[CHECKOUT_FIELDS.city],
        address: parsed.data[CHECKOUT_FIELDS.address],
      },
    });
  } catch {
    payment = null;
  }

  try {
    await saveOrderPayment({
      orderId: result.order_id,
      provider: provider.id,
      status: paymentStatus(payment),
      paymobOrderId: payment?.kind === "redirect" ? payment.providerOrderId : null,
    });
  } catch {
    await grantOrderAccess(result.order_id);
    return {
      ok: true,
      message: CHECKOUT_COPY.paymentStartFailed,
      fieldErrors: {},
      orderId: result.order_id,
      orderNumber: result.order_number,
    };
  }

  await grantOrderAccess(result.order_id);
  revalidateTag(CACHE_TAGS.products, "max");
  updateTag(CACHE_TAGS.orders);

  return {
    ok: true,
    message:
      payment === null
        ? CHECKOUT_COPY.paymentStartFailed
        : payment.kind === "confirmation"
          ? payment.message
          : null,
    fieldErrors: {},
    orderId: result.order_id,
    orderNumber: result.order_number,
    paymentUrl: payment?.kind === "redirect" ? payment.url : undefined,
  };
}
