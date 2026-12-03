import { paymobCallbackSchema } from "@/features/checkout/payments/paymob-schemas";
import { reconcilePaymobTransaction } from "@/features/checkout/payments/reconcile";
import { verifyPaymobSignature } from "@/features/checkout/payments/verify-webhook";
import { PAYMOB, PAYMOB_HEADERS } from "@/lib/constants";

const WEBHOOK_ERRORS = {
  invalidSignature: "Invalid signature",
  invalidJson: "Invalid JSON",
  invalidPayload: "Invalid payload",
  reconcileFailed: "Could not reconcile transaction",
} as const;

export async function POST(request: Request): Promise<Response> {
  const payload = await request.text();

  let body: unknown;
  try {
    body = JSON.parse(payload) as unknown;
  } catch {
    return Response.json({ error: WEBHOOK_ERRORS.invalidJson }, { status: 400 });
  }

  const parsed = paymobCallbackSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: WEBHOOK_ERRORS.invalidPayload }, { status: 400 });
  }

  const signature =
    request.headers.get(PAYMOB_HEADERS.signature) ??
    new URL(request.url).searchParams.get(PAYMOB.hmacQuery);

  if (!(await verifyPaymobSignature(parsed.data.obj, signature))) {
    return Response.json({ error: WEBHOOK_ERRORS.invalidSignature }, { status: 401 });
  }

  try {
    const result = await reconcilePaymobTransaction(parsed.data.obj);
    return Response.json({ received: true, status: result.status });
  } catch {
    return Response.json({ error: WEBHOOK_ERRORS.reconcileFailed }, { status: 500 });
  }
}
