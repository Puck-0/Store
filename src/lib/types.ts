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
