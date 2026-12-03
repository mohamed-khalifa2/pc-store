"use client";

import { buttonClassName } from "@/components/ui/button-styles";
import { CartIcon } from "@/components/ui/icons/CartIcon";
import { selectCartCount, useCartHydrated, useCartStore } from "@/features/cart/store/cart-store";
import { CART_COUNT_PLACEHOLDER, NAV_LABELS } from "@/lib/constants";

export function CartIndicator() {
  const hydrated = useCartHydrated();
  const storedCount = useCartStore(selectCartCount);
  const openCart = useCartStore((state) => state.openCart);
  const count = hydrated ? storedCount : CART_COUNT_PLACEHOLDER;

  const showCount = count > 0;
  const itemLabel = count === 1 ? NAV_LABELS.cartItem : NAV_LABELS.cartItems;

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={`${NAV_LABELS.cart}, ${count} ${itemLabel}`}
      className={buttonClassName(
        "ghost",
        "sm",
        "hover:bg-surface-900/80 hover:text-accent relative size-12 rounded-full px-0 text-white transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]",
      )}
    >
      <CartIcon aria-hidden="true" className="size-7 stroke-[2.2]" />
      <span
        aria-hidden="true"
        className={`bg-accent text-black-950 absolute -top-0.5 -right-1 grid min-w-6 place-items-center rounded-full px-1.5 py-0.5 text-xs font-black tabular-nums shadow-[0_0_0_2px_var(--color-black-950)] transition-opacity duration-[var(--duration-normal)] ${
          showCount ? "opacity-100" : "opacity-0"
        } ${hydrated ? "" : "opacity-60"}`}
      >
        {showCount ? count : 0}
      </span>
    </button>
  );
}
