import Link from "next/link";

import { ROUTES, SITE_NAME } from "@/lib/constants";

export function Logo() {
  return (
    <Link
      href={ROUTES.home}
      aria-label={`${SITE_NAME} home`}
      className="text-accent inline-flex py-2 text-lg font-black tracking-[0.2em] uppercase transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)] hover:text-white sm:text-2xl lg:text-[2rem]"
    >
      {SITE_NAME}
    </Link>
  );
}
