import type { Metadata } from "next";

import { OrderLookup } from "@/features/orders/components/OrderLookup";

export const metadata: Metadata = {
  title: "Track your order",
  robots: { index: false, follow: false },
};

export default function OrdersPage() {
  return <OrderLookup />;
}
