import "server-only";

import { getEnv } from "@/lib/env";

export type PaymobConfig = {
  secretKey: string;
  integrationId: number;
  iframeId: string;
  hmacSecret: string;
};

export function readPaymobConfig(): PaymobConfig | null {
  const env = getEnv();
  const integrationId = Number(env.PAYMOB_INTEGRATION_ID);

  if (
    !env.PAYMOB_SECRET_KEY ||
    !env.PAYMOB_HMAC_SECRET ||
    !env.PAYMOB_IFRAME_ID ||
    !Number.isInteger(integrationId) ||
    integrationId <= 0
  ) {
    return null;
  }

  return {
    secretKey: env.PAYMOB_SECRET_KEY,
    integrationId,
    iframeId: env.PAYMOB_IFRAME_ID,
    hmacSecret: env.PAYMOB_HMAC_SECRET,
  };
}
