import type { SVGProps } from "react";

import { cn } from "@/lib/utils/cn";

type UserPlusIconProps = SVGProps<SVGSVGElement>;

export function UserPlusIcon({ className, ...props }: UserPlusIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-5", className)}
      {...props}
    >
      <circle cx="9" cy="8" r="4" />
      <path d="M1 21a8 8 0 0 1 16 0M19 8v6M16 11h6" />
    </svg>
  );
}
