export const SITE_NAME = "PHANTOM";

export const SITE_DESCRIPTION =
  "High-performance PC parts, prebuilts, and upgrades for builders who refuse to compromise.";

export const DEFAULT_SITE_URL = "http://localhost:3000";

export const ADMIN_ROLE = "admin";
export const ADMIN_PATH_PREFIX = "/admin";

export const NEXT_PARAM = "next";

export const CACHE_TAGS = {
  products: "products",
  categories: "categories",
  banners: "banners",
  siteContent: "site-content",
  orders: "orders",
} as const;

export const STORAGE_BUCKETS = {
  banners: "banners",
  siteAssets: "site-assets",
  productImages: "product-images",
} as const;

export const BLUR_PLACEHOLDER =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+PHJlY3Qgd2lkdGg9IjE2IiBoZWlnaHQ9IjE2IiBmaWxsPSIjMGEwYTBhIi8+PGNpcmNsZSBjeD0iOCIgY3k9IjgiIHI9IjMiIGZpbGw9IiNiOGZmMmUiLz48L3N2Zz4=";

export const ROUTES = {
  home: "/",
  products: "/products",
  product: (slug: string) => `/products/${slug}`,
  bundles: "/bundles",
  search: "/search",
  categories: "/categories",
  category: (slug: string) => `/categories/${slug}`,
  cart: "/cart",
  checkout: "/checkout",
  orders: "/orders",
  order: (id: string) => `/orders/${id}`,
  about: "/about",
  terms: "/terms",
  refundPolicy: "/refund-policy",
  login: "/login",
  signup: "/signup",
  authCallback: "/auth/callback",
  account: "/account",
  accountProfile: "/account/profile",
  accountOrders: "/account/orders",
  admin: "/admin",
} as const;

export const NAV_LABELS = {
  primary: "Primary navigation",
  mobile: "Mobile navigation",
  footer: "Footer navigation",
  footerLegal: "Legal navigation",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  cart: "Cart",
  cartItem: "item",
  cartItems: "items",
  login: "Log in",
  register: "Create account",
} as const;

export const FOOTER_LABELS = {
  explore: "Explore",
  policies: "Policies",
  contact: "Contact",
  follow: "Follow",
} as const;

export const SUPABASE_REQUEST_TIMEOUT_MS = 120000;

export const CART_COUNT_PLACEHOLDER = 0;

export const CART_MAX_QUANTITY = 99;
export const CART_MAX_ITEMS = 50;
export const PRODUCTS_PER_PAGE = 12;
export const RELATED_PRODUCTS_LIMIT = 4;

export const PAYMENT_PROVIDERS = {
  cod: "cod",
  paymob: "paymob",
} as const;

export type PaymentProviderId = (typeof PAYMENT_PROVIDERS)[keyof typeof PAYMENT_PROVIDERS];

export const PAYMENT_STATUS = {
  unpaid: "unpaid",
  pending: "pending",
  paid: "paid",
  failed: "failed",
  refunded: "refunded",
} as const;

export type PaymentStatus = (typeof PAYMENT_STATUS)[keyof typeof PAYMENT_STATUS];

export const PAYMENT_PROVIDER_LABELS: Record<PaymentProviderId, string> = {
  cod: "Cash on delivery",
  paymob: "Card payment (Paymob)",
};

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  unpaid: "Pay on delivery",
  pending: "Awaiting payment",
  paid: "Paid",
  failed: "Payment failed",
  refunded: "Refunded",
};

export const PAYMOB = {
  baseUrl: "https://accept.paymob.com",
  currency: "EGP",
  intentionPath: "/v1/intention/",
  iframePath: "/api/acceptance/iframes",
  webhookPath: "/api/payments/paymob",
  responsePath: "/api/payments/paymob/response",
  hmacQuery: "hmac",
  requestTimeoutMs: 15000,
} as const;

export const ORDER_STATUS_LABELS = {
  pending: "Pending",
  paid: "Paid",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
  cancelled: "Cancelled",
  refunded: "Refunded",
} as const;

export const CHECKOUT_FIELDS = {
  fullName: "fullName",
  phone: "phone",
  governorate: "governorate",
  city: "city",
  address: "address",
  notes: "notes",
  items: "items",
  paymentProvider: "paymentProvider",
} as const;

export const PAYMOB_HEADERS = {
  signature: "x-paymob-signature",
} as const;
