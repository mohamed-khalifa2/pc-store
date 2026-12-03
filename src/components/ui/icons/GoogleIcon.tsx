import type { SVGProps } from "react";

import { cn } from "@/lib/utils/cn";

type GoogleIconProps = SVGProps<SVGSVGElement>;

export function GoogleIcon({ className, ...props }: GoogleIconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5", className)} {...props}>
      <path
        fill="currentColor"
        d="M12 11v2.6h5.6c-.3 1.6-1.9 4.3-5.6 4.3a6 6 0 1 1 0-12c1.9 0 3.2.8 4 1.5l2.1-2A9 9 0 1 0 21 12.4c0-.5-.1-1-.1-1.4H12Z"
      />
    </svg>
  );
}
