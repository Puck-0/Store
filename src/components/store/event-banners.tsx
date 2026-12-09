import Image from "next/image";
import Link from "next/link";
import type { StoreEvent } from "@/lib/types";

export function EventBanners({ events }: { events: StoreEvent[] }) {
  if (!events.length) return null;
  return (
    <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto">
      {events.map((event) => {
        const banner = (
          <span className="relative flex aspect-[2/1] items-end overflow-hidden rounded-card border sm:aspect-[3/1]">
            {event.image_url && (
              <Image src={event.image_url} alt="" fill preload sizes="(max-width: 1024px) 100vw, 1000px" className="object-cover" />
            )}
            <span className={`relative w-full p-4 text-xl font-bold ${event.image_url ? "bg-black/55 text-white" : ""}`}>
              {event.title_en}
            </span>
          </span>
        );
        return (
          <li key={event.id} className="w-full shrink-0 snap-center">
            {event.link ? <Link href={event.link}>{banner}</Link> : banner}
          </li>
        );
      })}
    </ul>
  );
}
