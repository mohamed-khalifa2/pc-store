import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { LinkButton } from "@/components/ui/LinkButton";
import { requireSessionUser } from "@/features/auth/queries/get-session-user";
import { ORDER_COPY } from "@/features/orders/config/copy";
import { OrdersList } from "@/features/orders/components/OrdersList";
import { getMyOrders } from "@/features/orders/queries/get-my-orders";
import { ROUTES } from "@/lib/constants";

export async function AccountOrders() {
  await requireSessionUser();
  const result = await getMyOrders();

  if (!result.ok) {
    return <ErrorState description={result.message} />;
  }

  if (result.orders.length === 0) {
    return (
      <EmptyState
        title={ORDER_COPY.emptyTitle}
        description={ORDER_COPY.emptyDescription}
        action={<LinkButton href={ROUTES.products}>{ORDER_COPY.browseProducts}</LinkButton>}
      />
    );
  }

  return <OrdersList orders={result.orders} />;
}
