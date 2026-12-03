"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type RevealProps = {
  children: ReactNode;
  /** Stagger in milliseconds, applied as the transition delay. */
  delay?: number;
  className?: string;
};

const REVEAL_HIDDEN = "translate-y-6 opacity-0";
const REVEAL_VISIBLE = "translate-y-0 opacity-100";

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none",
        "motion-reduce:translate-y-0 motion-reduce:opacity-100",
        visible ? REVEAL_VISIBLE : REVEAL_HIDDEN,
        className,
      )}
    >
      {children}
    </div>
  );
}
