import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";
import { CartSkeleton } from "@/features/cart/components/CartSkeleton";

export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite" className="min-h-[60vh]">
      <Container className="py-16">
        <Skeleton className="h-20 w-64" />
        <div className="mt-12">
          <CartSkeleton />
        </div>
      </Container>
    </div>
  );
}
