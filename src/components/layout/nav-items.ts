import { NAV_LABELS, ROUTES } from "@/lib/constants";

export const PRIMARY_NAV_ITEMS = [
  { label: "Products", href: ROUTES.products },
  { label: "Bundles", href: ROUTES.bundles },
  { label: "Categories", href: ROUTES.categories },
] as const;

export const AUTH_NAV_ITEMS = [
  { label: NAV_LABELS.login, href: ROUTES.login },
  { label: NAV_LABELS.register, href: ROUTES.signup },
] as const;

export const FOOTER_NAV_ITEMS = [
  { label: "Home", href: ROUTES.home },
  { label: "About us", href: ROUTES.about },
] as const;

export const FOOTER_POLICY_ITEMS = [
  { label: "About us", href: ROUTES.about },
  { label: "Refund policy", href: ROUTES.refundPolicy },
  { label: "Terms and conditions", href: ROUTES.terms },
] as const;
