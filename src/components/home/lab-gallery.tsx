"use client";

import Image from "next/image";
import { useState } from "react";

/** Performance Lab: the product's own photos, switchable (macro shots are whatever the admin uploaded). */
export function LabGallery({ images, name }: { images: string[]; name: string }) {
  const [index, setIndex] = useState(0);
  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[4/3] overflow-hidden bg-surface">
        <Image src={images[index]} alt={name} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain p-6" />
      </div>
      {images.length > 1 && (
        <ul className="flex gap-2 overflow-x-auto">
          {images.map((src, n) => (
            <li key={src}>
              <button
                type="button"
                aria-label={`${name} ${n + 1}`}
                aria-current={n === index}
                onClick={() => setIndex(n)}
                className="relative block size-16 overflow-hidden bg-surface outline-offset-2 aria-[current=true]:outline-2 aria-[current=true]:outline-white sm:size-20"
              >
                <Image src={src} alt="" fill sizes="80px" className="object-contain p-1" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
