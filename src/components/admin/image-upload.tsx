"use client";

import { useState } from "react";
import { addImages } from "@/app/admin/products/actions";
import { IMAGE_BUCKET } from "@/lib/storage";
import { createClient } from "@/lib/supabase/client";

const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const MAX_BYTES = 5 * 1024 * 1024;

// Files go straight from the browser to Supabase Storage; only admins pass its policy.
export function ImageUpload({ productId, colorId }: { productId: string; colorId: string }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function upload(input: HTMLInputElement) {
    const files = Array.from(input.files ?? []);
    if (!files.length) return;
    if (files.some((f) => !TYPES[f.type] || f.size > MAX_BYTES)) {
      setMessage("Use JPG, PNG or WebP images up to 5 MB.");
      input.value = "";
      return;
    }

    setBusy(true);
    setMessage("Uploading…");
    const bucket = createClient().storage.from(IMAGE_BUCKET);
    const urls: string[] = [];
    let failed = false;

    for (const file of files) {
      const path = `${productId}/${colorId}/${crypto.randomUUID()}.${TYPES[file.type]}`;
      const { error } = await bucket.upload(path, file, { cacheControl: "31536000" });
      if (error) {
        failed = true;
        break;
      }
      urls.push(bucket.getPublicUrl(path).data.publicUrl);
    }

    const saved = urls.length ? await addImages(colorId, urls) : {};
    setMessage(failed || saved.error ? "Upload failed. Please try again." : "");
    setBusy(false);
    input.value = "";
  }

  return (
    <label className="block">
      <span className="mb-1 block text-sm">Add images</span>
      <input
        type="file"
        multiple
        accept={Object.keys(TYPES).join(",")}
        disabled={busy}
        onChange={(e) => upload(e.currentTarget)}
      />
      <span role="status" className="ml-2 text-sm">{message}</span>
    </label>
  );
}
