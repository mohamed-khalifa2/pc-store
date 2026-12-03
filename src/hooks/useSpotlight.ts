"use client";

import { useCallback, useRef, type MouseEvent, type RefObject } from "react";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const SPOTLIGHT_OPACITY = "0.14";

type SpotlightHandlers<T extends HTMLElement> = {
  ref: RefObject<T | null>;
  onMouseEnter: () => void;
  onMouseMove: (event: MouseEvent<T>) => void;
  onMouseLeave: () => void;
};

function hasFinePointer(): boolean {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

/**
 * Tracks the cursor inside an element by writing `--x` / `--y` CSS variables.
 * Refs only, so moving the mouse never re-renders. Touch devices never write
 * the variables, which keeps the spotlight overlay disabled there.
 */
export function useSpotlight<T extends HTMLElement>(): SpotlightHandlers<T> {
  const ref = useRef<T>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const enabledRef = useRef(false);

  const onMouseEnter = useCallback(() => {
    const element = ref.current;
    if (!element) return;

    enabledRef.current = hasFinePointer();
    if (!enabledRef.current) return;

    rectRef.current = element.getBoundingClientRect();
    element.style.setProperty("--spotlight-opacity", SPOTLIGHT_OPACITY);
  }, []);

  const onMouseMove = useCallback((event: MouseEvent<T>) => {
    const element = ref.current;
    if (!element) return;

    if (!enabledRef.current) {
      if (!hasFinePointer()) return;
      enabledRef.current = true;
    }

    const rect = rectRef.current ?? element.getBoundingClientRect();
    rectRef.current = rect;

    element.style.setProperty("--x", `${event.clientX - rect.left}px`);
    element.style.setProperty("--y", `${event.clientY - rect.top}px`);
    element.style.setProperty("--spotlight-opacity", SPOTLIGHT_OPACITY);
  }, []);

  const onMouseLeave = useCallback(() => {
    const element = ref.current;
    if (!element) return;

    rectRef.current = null;
    element.style.setProperty("--spotlight-opacity", "0");
  }, []);

  return { ref, onMouseEnter, onMouseMove, onMouseLeave };
}
