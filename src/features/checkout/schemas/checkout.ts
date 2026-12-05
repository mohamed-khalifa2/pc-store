import { z } from "zod";

import { cartItemsSchema, type CartItem } from "@/features/cart/schemas/cart";
import { EGYPT_GOVERNORATES } from "@/features/checkout/config/governorates";
import { CHECKOUT_FIELDS, PAYMENT_PROVIDERS } from "@/lib/constants";

const phonePattern = /^01[0-25]\d{8}$/;

export const checkoutShippingSchema = z.object({
  [CHECKOUT_FIELDS.fullName]: z
    .string()
    .trim()
    .min(2, { error: "Enter your full name." })
    .max(100, { error: "Keep your name to 100 characters or fewer." }),
  [CHECKOUT_FIELDS.phone]: z
    .string()
    .trim()
    .regex(phonePattern, { error: "Enter a valid Egyptian mobile number, like 01012345678." }),
  [CHECKOUT_FIELDS.email]: z
    .email({ error: "Enter a valid email address so we can send order updates." })
    .trim()
    .toLowerCase(),
  [CHECKOUT_FIELDS.governorate]: z.enum(EGYPT_GOVERNORATES, {
    error: "Select your governorate.",
  }),
  [CHECKOUT_FIELDS.city]: z
    .string()
    .trim()
    .min(2, { error: "Enter your city or area." })
    .max(100, { error: "Keep the city to 100 characters or fewer." }),
  [CHECKOUT_FIELDS.address]: z
    .string()
    .trim()
    .min(5, { error: "Enter your street address." })
    .max(300, { error: "Keep the address to 300 characters or fewer." }),
  [CHECKOUT_FIELDS.notes]: z
    .string()
    .trim()
    .max(1000, { error: "Keep notes to 1000 characters or fewer." }),
});

export const checkoutFormSchema = checkoutShippingSchema.extend({
  [CHECKOUT_FIELDS.items]: z.string().min(1, { error: "Your cart is empty." }),
  [CHECKOUT_FIELDS.paymentProvider]: z.enum(
    [PAYMENT_PROVIDERS.cod, PAYMENT_PROVIDERS.paymob] as const,
    { error: "Choose a payment method." },
  ),
});

export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;

export function parseCartInput(value: string): CartItem[] | null {
  try {
    const parsed = cartItemsSchema.safeParse(JSON.parse(value) as unknown);
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
