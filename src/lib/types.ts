export type Variant = { id: string; size: string; stock: number };

export type ProductColor = {
  id: string;
  name: string;
  hex: string;
  images: string[];
  variants: Variant[];
};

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
