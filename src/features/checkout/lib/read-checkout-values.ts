import type { CheckoutValues } from "@/features/checkout/lib/checkout-state";
import { checkoutFormValue } from "@/features/checkout/lib/form-data";
import { CHECKOUT_FIELDS } from "@/lib/constants";

/** Raw field values kept so a failed submit can repopulate the form. */
export function readCheckoutValues(formData: FormData): CheckoutValues {
  return {
    [CHECKOUT_FIELDS.fullName]: checkoutFormValue(formData, CHECKOUT_FIELDS.fullName),
    [CHECKOUT_FIELDS.phone]: checkoutFormValue(formData, CHECKOUT_FIELDS.phone),
    [CHECKOUT_FIELDS.email]: checkoutFormValue(formData, CHECKOUT_FIELDS.email),
    [CHECKOUT_FIELDS.governorate]: checkoutFormValue(formData, CHECKOUT_FIELDS.governorate),
    [CHECKOUT_FIELDS.city]: checkoutFormValue(formData, CHECKOUT_FIELDS.city),
    [CHECKOUT_FIELDS.address]: checkoutFormValue(formData, CHECKOUT_FIELDS.address),
    [CHECKOUT_FIELDS.notes]: checkoutFormValue(formData, CHECKOUT_FIELDS.notes),
    [CHECKOUT_FIELDS.paymentProvider]: checkoutFormValue(formData, CHECKOUT_FIELDS.paymentProvider),
  };
}
