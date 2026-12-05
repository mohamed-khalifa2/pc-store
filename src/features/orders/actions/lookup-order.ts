"use server";

import { redirect } from "next/navigation";

import { grantOrderAccess } from "@/features/orders/lib/order-access";
import { ORDER_COPY } from "@/features/orders/config/copy";
import {
  ORDER_LOOKUP_FIELDS,
  orderLookupSchema,
  type OrderLookupFieldErrors,
} from "@/features/orders/schemas/order-lookup";
import { ROUTES } from "@/lib/constants";
import { createAdminClient } from "@/lib/supabase/admin";

export type OrderLookupState = {
  status: "idle" | "error";
  message: string | null;
  fieldErrors: OrderLookupFieldErrors;
};

function formString(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value : "";
}

export async function lookupOrder(
  _previous: OrderLookupState,
  formData: FormData,
): Promise<OrderLookupState> {
  const parsed = orderLookupSchema.safeParse({
    [ORDER_LOOKUP_FIELDS.orderNumber]: formString(formData.get(ORDER_LOOKUP_FIELDS.orderNumber)),
    [ORDER_LOOKUP_FIELDS.email]: formString(formData.get(ORDER_LOOKUP_FIELDS.email)),
  });

  if (!parsed.success) {
    const fieldErrors: OrderLookupFieldErrors = {};

    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === ORDER_LOOKUP_FIELDS.orderNumber || field === ORDER_LOOKUP_FIELDS.email) {
        fieldErrors[field] = [...(fieldErrors[field] ?? []), issue.message];
      }
    }

    return { status: "error", message: ORDER_COPY.lookupCheckFields, fieldErrors };
  }

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("orders")
    .select("id, customer_email")
    .eq("order_number", parsed.data[ORDER_LOOKUP_FIELDS.orderNumber])
    .maybeSingle();

  if (error) {
    return { status: "error", message: ORDER_COPY.lookupError, fieldErrors: {} };
  }

  const storedEmail = data?.customer_email?.trim().toLowerCase();
  if (!data || !storedEmail || storedEmail !== parsed.data[ORDER_LOOKUP_FIELDS.email]) {
    return { status: "error", message: ORDER_COPY.lookupNotFound, fieldErrors: {} };
  }

  await grantOrderAccess(data.id);
  redirect(ROUTES.order(data.id));
}
