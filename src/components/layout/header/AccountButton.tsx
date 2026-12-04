"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import { UserIcon } from "@/components/ui/icons/UserIcon";
import type { SessionUser } from "@/features/auth/queries/get-session-user";
import { useClickOutside } from "@/hooks/useClickOutside";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils/cn";

import { AccountMenu } from "./AccountMenu";
import { accountDisplayName, accountInitial } from "./account-display";

const GUEST_BUTTON =
  "text-surface-200 hover:bg-white/5 hover:text-accent relative flex size-10 items-center justify-center rounded-full transition-[color,background-color,transform] duration-200 ease-[var(--ease-out-expo)] before:absolute before:-inset-0.5 before:content-[''] hover:scale-105 active:scale-95 focus-visible:ring-accent focus-visible:ring-offset-black-950 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transform-none";

const ACCOUNT_BUTTON =
  "bg-black text-white ring-1 relative grid size-[34px] place-items-center rounded-full text-sm font-black uppercase transition-[transform,box-shadow] duration-200 ease-[var(--ease-out-expo)] before:absolute before:-inset-[5px] before:content-[''] hover:scale-105 hover:ring-offset-black-950 active:scale-95 focus-visible:ring-offset-[3px] focus-visible:ring-offset-black-950 focus-visible:outline-none motion-reduce:transform-none";

export function AccountButton({ user }: { user: SessionUser | null }) {
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const pathname = usePathname();
  const [menuState, setMenuState] = useState({ open: false, pathname });
  const open = menuState.open && menuState.pathname === pathname;

  const close = useCallback(
    (focusButton = false) => {
      setMenuState({ open: false, pathname });
      if (focusButton) buttonRef.current?.focus();
    },
    [pathname],
  );

  const toggle = () => {
    setMenuState((current) => ({
      open: !(current.open && current.pathname === pathname),
      pathname,
    }));
  };

  useClickOutside([buttonRef, menuRef], () => close(), open);

  useEffect(() => {
    if (!open) return;
    itemRefs.current[0]?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      close(true);
    };

    const onPopState = () => close();

    document.addEventListener("keydown", onEscape);
    window.addEventListener("popstate", onPopState);

    return () => {
      document.removeEventListener("keydown", onEscape);
      window.removeEventListener("popstate", onPopState);
    };
  }, [open, close]);

  if (!user) {
    return (
      <Link href={ROUTES.login} aria-label="Log in" className={GUEST_BUTTON}>
        <UserIcon className="size-[1.35rem]" />
      </Link>
    );
  }

  const moveFocus = (step: 1 | -1) => {
    const items = itemRefs.current.filter((item): item is HTMLElement => item !== null);
    if (items.length === 0) return;

    const currentIndex = items.indexOf(document.activeElement as HTMLElement);
    const nextIndex = (currentIndex + step + items.length) % items.length;
    items[nextIndex]?.focus();
  };

  const onMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveFocus(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      moveFocus(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      itemRefs.current[0]?.focus();
    } else if (event.key === "End") {
      event.preventDefault();
      itemRefs.current[itemRefs.current.length - 1]?.focus();
    } else if (event.key === "Tab") {
      close();
    }
  };

  const setItemRef = (index: number) => (node: HTMLElement | null) => {
    itemRefs.current[index] = node;
  };

  return (
    <div className="relative flex size-10 items-center justify-center">
      <button
        ref={buttonRef}
        type="button"
        aria-label={`Account menu for ${accountDisplayName(user)}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={toggle}
        className={cn(
          ACCOUNT_BUTTON,
          open && "ring-accent ring-offset-black-950 ring-2 ring-offset-[3px]",
        )}
      >
        {accountInitial(user)}
      </button>
      <AccountMenu
        id={menuId}
        open={open}
        user={user}
        menuRef={menuRef}
        onClose={() => close()}
        onKeyDown={onMenuKeyDown}
        setItemRef={setItemRef}
      />
    </div>
  );
}
