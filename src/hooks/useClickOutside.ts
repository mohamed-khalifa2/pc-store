import { useEffect, type RefObject } from "react";

type ClickOutsideRef = RefObject<HTMLElement | null>;

export function useClickOutside(
  refs: readonly ClickOutsideRef[],
  onOutside: () => void,
  enabled = true,
) {
  useEffect(() => {
    if (!enabled) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;

      if (!(target instanceof Node)) return;
      if (refs.some((ref) => ref.current?.contains(target))) return;

      onOutside();
    };

    document.addEventListener("pointerdown", onPointerDown);

    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [refs, onOutside, enabled]);
}
