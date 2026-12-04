"use client";

import Link from "next/link";
import { useId, useState } from "react";

import { HeaderSearch } from "@/components/layout/HeaderSearch";
import { AUTH_NAV_ITEMS, PRIMARY_NAV_ITEMS } from "@/components/layout/nav-items";
import { buttonClassName } from "@/components/ui/button-styles";
import { CloseIcon } from "@/components/ui/icons/CloseIcon";
import { MenuIcon } from "@/components/ui/icons/MenuIcon";
import { LogoutButton } from "@/features/auth/components/LogoutButton";
import { AUTH_COPY } from "@/features/auth/lib/copy";
import { NAV_LABELS, ROUTES } from "@/lib/constants";

type MobileNavProps = {
  signedIn: boolean;
};

export function MobileNav({ signedIn }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const close = () => setIsOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-controls={panelId}
        aria-expanded={isOpen}
        aria-label={isOpen ? NAV_LABELS.menuClose : NAV_LABELS.menuOpen}
        className={buttonClassName("secondary", "sm", "size-11 min-h-11 min-w-11 px-0!")}
        onClick={() => setIsOpen((current) => !current)}
      >
        {isOpen ? <CloseIcon /> : <MenuIcon />}
      </button>

      <nav
        id={panelId}
        aria-label={NAV_LABELS.mobile}
        aria-hidden={!isOpen}
        className={`border-surface-800 bg-black-950/95 absolute inset-x-0 top-20 border-b px-5 py-6 shadow-2xl shadow-black backdrop-blur-xl transition-[opacity,transform,visibility] duration-[var(--duration-normal)] ease-[var(--ease-out-expo)] sm:px-8 ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="mb-5 lg:hidden">
          <HeaderSearch onSubmit={close} />
        </div>
        <ul className="flex flex-col">
          {PRIMARY_NAV_ITEMS.map((item) => (
            <li key={item.href} className="border-surface-800 border-b last:border-b-0">
              <Link
                href={item.href}
                className="text-surface-200 hover:text-accent block py-3 text-base font-black tracking-[0.12em] uppercase transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]"
                onClick={close}
                tabIndex={isOpen ? 0 : -1}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="border-surface-800 mt-4 grid gap-2 border-t pt-4 sm:grid-cols-2">
          {signedIn ? (
            <>
              <Link
                href={ROUTES.accountOrders}
                className={buttonClassName("secondary", "md", "w-full")}
                onClick={close}
                tabIndex={isOpen ? 0 : -1}
              >
                {AUTH_COPY.ordersTitle}
              </Link>
              <LogoutButton className="w-full" />
            </>
          ) : (
            AUTH_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={buttonClassName("secondary", "md", "w-full")}
                onClick={close}
                tabIndex={isOpen ? 0 : -1}
              >
                {item.label}
              </Link>
            ))
          )}
        </div>
      </nav>
    </div>
  );
}
