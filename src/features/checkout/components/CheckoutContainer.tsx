import { CheckoutForm } from "@/features/checkout/components/CheckoutForm";
import { paymobProvider } from "@/features/checkout/payments/paymob";

export function CheckoutContainer() {
  return <CheckoutForm paymobAvailable={paymobProvider.isAvailable()} />;
}
