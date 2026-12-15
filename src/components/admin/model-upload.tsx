"use client";

import { useState } from "react";
import { useT } from "@/i18n/client";
import { IMAGE_BUCKET } from "@/lib/storage";
import { createClient } from "@/lib/supabase/client";
import type { FormState } from "./action-form";
import { useIsDemo } from "./demo-context";

const MAX_BYTES = 15 * 1024 * 1024;

/** Uploads one .glb (3D model) straight to Supabase Storage, then records its URL for the color. */
export function ModelUpload({ folder, current, save }: { folder: string; current: string | null; save: (url: string | null) => Promise<FormState> }) {
  const { a } = useT();
  const demo = useIsDemo();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function upload(input: HTMLInputElement) {
    const file = input.files?.[0];
    if (!file) return;
    if (demo) {
      setMessage(a.uploadDemo);
      input.value = "";
      return;
    }
    if (!/\.glb$/i.test(file.name) || file.size > MAX_BYTES) {
      setMessage(a.modelBad);
      input.value = "";
      return;
    }
    setBusy(true);
    setMessage(a.uploading);
    const bucket = createClient().storage.from(IMAGE_BUCKET);
    const path = `${folder}/${crypto.randomUUID()}.glb`;
    const { error } = await bucket.upload(path, file, { contentType: "model/gltf-binary", cacheControl: "31536000" });
    const saved = error ? { error: "upload" } : await save(bucket.getPublicUrl(path).data.publicUrl);
    setMessage(error || saved.error ? a.uploadFailed : (saved.ok ?? ""));
    setBusy(false);
    input.value = "";
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold">
        {a.fModel}: <span className="font-normal text-muted">{current ? a.modelHas : a.modelNone}</span>
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <label className="btn-outline min-h-10! cursor-pointer px-4! text-xs!">
          {a.modelUpload}
          <input type="file" accept=".glb,model/gltf-binary" disabled={busy} onChange={(e) => upload(e.currentTarget)} className="sr-only" />
        </label>
        {current && (
          <button type="button" disabled={busy} onClick={async () => setMessage((await save(null)).ok ?? "")} className="btn-danger">
            {a.remove}
          </button>
        )}
        <span role="status" className="text-sm">{message}</span>
      </div>
    </div>
  );
}
