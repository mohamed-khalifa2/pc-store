import "server-only";

import { z } from "zod";

import { requireAdmin } from "@/features/auth/lib/require-admin";
import { getAdminBundles } from "@/features/bundles/queries/get-admin-bundles";
import { orderRowSchema } from "@/features/orders/schemas/order";
import type { OrderSummary } from "@/features/orders/types";
import { SITE_CONTENT_KEYS } from "@/features/site-content/config/keys";
import { getAdminSiteContent } from "@/features/site-content/queries/get-admin-site-content";
import { createAdminClient } from "@/lib/supabase/admin";

export const LOW_STOCK_THRESHOLD = 5;

const RECENT_ORDERS_LIMIT = 5;
const PENDING_ORDER_STATUS = "pending";

type CountQuery = PromiseLike<{ count: number | null; error: unknown }>;

export type AdminOverviewData = {
  products: { total: number; published: number; lowStock: number };
  categories: number;
  bundles: number;
  banners: { total: number; active: number };
  heroImage: string | null;
  pendingOrders: number;
  recentOrders: OrderSummary[];
};

async function countRows(query: CountQuery): Promise<number> {
  try {
    const { count, error } = await query;
    return error ? 0 : (count ?? 0);
  } catch {
    return 0;
  }
}

async function loadRecentOrders(
  client: ReturnType<typeof createAdminClient>,
): Promise<OrderSummary[]> {
  try {
    const { data, error } = await client
      .from("orders")
      .select("*")
      .order("placed_at", { ascending: false })
      .limit(RECENT_ORDERS_LIMIT);

    if (error) return [];
    const parsed = z.array(orderRowSchema).safeParse(data ?? []);
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

async function loadHeroImage(): Promise<string | null> {
  try {
    const entries = await getAdminSiteContent();
    const value = entries.find((entry) => entry.key === SITE_CONTENT_KEYS.heroImage)?.value;
    return typeof value === "string" && value.trim() ? value : null;
  } catch {
    return null;
  }
}

async function loadBundleCount(): Promise<number> {
  try {
    return (await getAdminBundles()).length;
  } catch {
    return 0;
  }
}

export async function getAdminOverview(): Promise<AdminOverviewData> {
  await requireAdmin();

  const client = createAdminClient();

  const [
    productsTotal,
    productsPublished,
    lowStock,
    categories,
    bannersTotal,
    bannersActive,
    pendingOrders,
    bundles,
    heroImage,
    recentOrders,
  ] = await Promise.all([
    countRows(client.from("products").select("id", { count: "exact", head: true })),
    countRows(
      client.from("products").select("id", { count: "exact", head: true }).eq("is_published", true),
    ),
    countRows(
      client
        .from("products")
        .select("id", { count: "exact", head: true })
        .lte("stock", LOW_STOCK_THRESHOLD),
    ),
    countRows(client.from("categories").select("id", { count: "exact", head: true })),
    countRows(client.from("banners").select("id", { count: "exact", head: true })),
    countRows(
      client.from("banners").select("id", { count: "exact", head: true }).eq("is_active", true),
    ),
    countRows(
      client
        .from("orders")
        .select("id", { count: "exact", head: true })
        .eq("status", PENDING_ORDER_STATUS),
    ),
    loadBundleCount(),
    loadHeroImage(),
    loadRecentOrders(client),
  ]);

  return {
    products: { total: productsTotal, published: productsPublished, lowStock },
    categories,
    bundles,
    banners: { total: bannersTotal, active: bannersActive },
    heroImage,
    pendingOrders,
    recentOrders,
  };
}
