import { requireUser } from "@/features/auth/lib/require-user";
import { CheckoutForm } from "@/features/checkout/components/CheckoutForm";
import { paymobProvider } from "@/features/checkout/payments/paymob";

export async function CheckoutContainer() {
  const user = await requireUser();
  return <CheckoutForm email={user.email} paymobAvailable={paymobProvider.isAvailable()} />;
}
