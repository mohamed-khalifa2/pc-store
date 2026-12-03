"use client";

import Link from "next/link";
import type { KeyboardEvent as ReactKeyboardEvent, RefObject } from "react";

import { LogOutIcon } from "@/components/ui/icons/LogOutIcon";
import { PackageIcon } from "@/components/ui/icons/PackageIcon";
import { UserIcon } from "@/components/ui/icons/UserIcon";
import { logoutAction } from "@/features/auth/actions/logout";
import type { SessionUser } from "@/features/auth/queries/get-session-user";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

import { accountDisplayName, accountInitial } from "./account-display";

const MENU_ITEM =
  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-surface-200 transition-[color,background-color,transform] duration-200 ease-[var(--ease-out-expo)] hover:translate-x-[3px] hover:bg-accent/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset motion-reduce:transition-none motion-reduce:hover:translate-x-0 [&_svg]:transition-colors [&_svg]:duration-200 hover:[&_svg]:text-accent";

const ITEM_DELAYS = [
  "[animation-delay:45ms]",
  "[animation-delay:90ms]",
  "[animation-delay:135ms]",
] as const;

type AccountMenuProps = {
  id: string;
  open: boolean;
  user: SessionUser;
  menuRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
  onKeyDown: (event: ReactKeyboardEvent<HTMLDivElement>) => void;
  setItemRef: (index: number) => (node: HTMLElement | null) => void;
};

export function AccountMenu({
  id,
  open,
  user,
  menuRef,
  onClose,
  onKeyDown,
  setItemRef,
}: AccountMenuProps) {
  const name = accountDisplayName(user);
  const email = user.email ?? "No email on file";

  return (
    <div
      ref={menuRef}
      id={id}
      role="menu"
      aria-label="Account"
      onKeyDown={onKeyDown}
      className={cn(
        "fixed top-[5.5rem] right-3 z-50 w-[250px] max-w-[calc(100vw-1.5rem)] origin-top-right rounded-2xl border border-white/15 bg-black/90 p-2 shadow-2xl backdrop-blur-xl",
        "transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
        "sm:absolute sm:top-full sm:right-0 sm:mt-2",
        open
          ? "visible translate-y-0 scale-100 opacity-100"
          : "pointer-events-none invisible -translate-y-2 scale-95 opacity-0",
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 rounded-xl px-3 py-2.5",
          open && "animate-account-item motion-reduce:animate-none",
        )}
      >
        <span className="bg-accent text-black-950 grid size-9 shrink-0 place-items-center rounded-full text-sm font-black uppercase">
          {accountInitial(user)}
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-bold text-white">{name}</span>
          <span className="text-surface-400 block truncate text-xs">{email}</span>
        </span>
      </div>

      <Link
        ref={setItemRef(0)}
        href={ROUTES.accountProfile}
        role="menuitem"
        tabIndex={-1}
        onClick={onClose}
        className={cn(
          MENU_ITEM,
          open && "animate-account-item motion-reduce:animate-none",
          ITEM_DELAYS[0],
        )}
      >
        <UserIcon className="text-surface-400 size-4 shrink-0" />
        Profile
      </Link>
      <Link
        ref={setItemRef(1)}
        href={ROUTES.accountOrders}
        role="menuitem"
        tabIndex={-1}
        onClick={onClose}
        className={cn(
          MENU_ITEM,
          open && "animate-account-item motion-reduce:animate-none",
          ITEM_DELAYS[1],
        )}
      >
        <PackageIcon className="text-surface-400 size-4 shrink-0" />
        Orders
      </Link>

      <div role="separator" className="bg-surface-800 my-1 h-px" />

      <form action={logoutAction} onSubmit={onClose}>
        <button
          ref={setItemRef(2)}
          type="submit"
          role="menuitem"
          tabIndex={-1}
          onClick={onClose}
          className={cn(
            MENU_ITEM,
            "text-danger hover:bg-danger/10 hover:text-danger hover:[&_svg]:text-danger w-full",
            open && "animate-account-item motion-reduce:animate-none",
            ITEM_DELAYS[2],
          )}
        >
          <LogOutIcon className="size-4 shrink-0" />
          Log out
        </button>
      </form>
    </div>
  );
}
