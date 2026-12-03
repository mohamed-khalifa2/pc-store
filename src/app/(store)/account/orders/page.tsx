import type { Metadata } from "next";
import { Suspense } from "react";

import { Container } from "@/components/ui/Container";
import { ACCOUNT_COPY } from "@/features/account/config/copy";
import { AccountPageHeader } from "@/features/account/components/AccountPageHeader";
import { AccountOrders } from "@/features/account/components/AccountOrders";
import { AccountOrdersSkeleton } from "@/features/account/components/AccountSkeletons";

export const metadata: Metadata = {
  title: "Orders",
  robots: { index: false, follow: false },
};

export default function AccountOrdersPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="space-y-10">
        <AccountPageHeader
          active="orders"
          title={ACCOUNT_COPY.ordersTitle}
          description={ACCOUNT_COPY.ordersDescription}
        />
        <Suspense fallback={<AccountOrdersSkeleton />}>
          <AccountOrders />
        </Suspense>
      </Container>
    </section>
  );
}
