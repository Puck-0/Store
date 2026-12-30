export type Variant = { id: string; size: string; stock: number };

export type ProductColor = {
  id: string;
  name: string;
  hex: string;
  images: string[];
  model_url?: string | null;
  /** Display order of a product's colours (phase12.sql). Missing until that SQL is run: then the database order is kept. */
  position?: number;
  variants: Variant[];
};

export type Spec = { label: string; value: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  description_en: string;
  description_fr: string | null;
  description_ar: string | null;
  price_cents: number;
  discount_percent: number;
  is_published: boolean;
  created_at?: string;
  // Added by supabase/phase8.sql; older databases simply return none of these.
  category?: string | null;
  is_featured?: boolean;
  specs?: Spec[] | null;
};

export type Coupon = {
  id: string;
  code: string;
  percent_off: number | null;
  amount_off_cents: number | null;
  expires_at: string | null;
  max_uses: number | null;
  used_count: number;
  is_active: boolean;
  /** Personal coupons (a Champion's friend code and rewards) belong to one customer and are not listed for the admin. */
  owner_id?: string | null;
};

export type StoreEvent = {
  id: string;
  title_en: string;
  title_fr: string | null;
  title_ar: string | null;
  image_url: string | null;
  link: string | null;
  starts_at: string;
  ends_at: string | null;
  is_active: boolean;
};

export type OrderStatus = "pending" | "paid" | "shipped" | "cancelled";

export type Order = {
  id: string;
  status: OrderStatus;
  total_cents: number;
  coupon_code: string | null;
  created_at: string;
  ship_name?: string | null;
  ship_phone?: string | null;
  ship_address?: Partial<import("./shipping").ShipAddress> | null;
  profiles: { full_name: string | null; email: string | null } | null;
  order_items: {
    id: string;
    variant_id?: string | null;
    product_name: string;
    color_name: string;
    size: string;
    unit_price_cents: number;
    quantity: number;
  }[];
};

export type CatalogProduct = Product & { product_colors: ProductColor[] };

/** A brand logo shown on the storefront. `name` equals the category of the products it groups. */
export type Brand = { id: string; name: string; logo_url: string | null; sort_order: number };
