import { NextResponse } from "next/server";

import {
  transactionFromQuery,
  type PaymobTransaction,
} from "@/features/checkout/payments/paymob-schemas";
import { reconcilePaymobTransaction } from "@/features/checkout/payments/reconcile";
import { verifyPaymobSignature } from "@/features/checkout/payments/verify-webhook";
import { PAYMOB, PAYMOB_HEADERS, ROUTES } from "@/lib/constants";

function redirectTo(origin: string, path: string): NextResponse {
  return NextResponse.redirect(new URL(path, origin), 303);
}

async function readTransaction(request: Request, searchParams: URLSearchParams) {
  const transaction: PaymobTransaction | null = transactionFromQuery(searchParams);
  const signature =
    searchParams.get(PAYMOB.hmacQuery) ?? request.headers.get(PAYMOB_HEADERS.signature);

  if (!transaction || !(await verifyPaymobSignature(transaction, signature))) {
    return null;
  }

  return transaction;
}

export async function GET(request: Request): Promise<NextResponse> {
  const { searchParams, origin } = new URL(request.url);
  const transaction = await readTransaction(request, searchParams);

  if (!transaction) {
    return redirectTo(origin, `${ROUTES.orders}?payment=failed`);
  }

  try {
    const result = await reconcilePaymobTransaction(transaction);
    if (result.orderId && result.status !== "mismatch") {
      return redirectTo(origin, ROUTES.order(result.orderId));
    }
  } catch {
    return redirectTo(origin, `${ROUTES.orders}?payment=failed`);
  }

  return redirectTo(origin, `${ROUTES.orders}?payment=failed`);
}
