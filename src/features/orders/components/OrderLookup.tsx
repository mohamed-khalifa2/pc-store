import { Container } from "@/components/ui/Container";
import { ORDER_COPY } from "@/features/orders/config/copy";
import { OrderLookupForm } from "@/features/orders/components/OrderLookupForm";

export function OrderLookup() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl">
          <header className="mb-10 space-y-4">
            <p className="text-accent text-xs font-black tracking-[0.35em] uppercase">
              {ORDER_COPY.eyebrow}
            </p>
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">
              {ORDER_COPY.lookupTitle}
            </h1>
            <p className="text-surface-400 max-w-xl text-sm leading-relaxed">
              {ORDER_COPY.lookupDescription}
            </p>
          </header>
          <OrderLookupForm />
        </div>
      </Container>
    </section>
  );
}
