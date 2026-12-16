import Image from "next/image";
import { ActionForm } from "@/components/admin/action-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { ImageUpload } from "@/components/admin/image-upload";
import { getLocale, getT } from "@/i18n/server";
import type { Dict } from "@/i18n/en";
import { requireAdminPage } from "@/lib/admin-access";
import { toDay } from "@/lib/marketing-input";
import { createClient } from "@/lib/supabase/server";
import type { StoreEvent } from "@/lib/types";
import { deleteEvent, saveEvent, setEventImage } from "./actions";

function status(e: StoreEvent, now: string) {
  if (!e.is_active) return "eventHidden" as const;
  if (new Date(e.starts_at).toISOString() > now) return "eventScheduled" as const;
  if (e.ends_at && new Date(e.ends_at).toISOString() < now) return "eventEnded" as const;
  return "eventLive" as const;
}

const pill = { eventLive: "bg-lime text-ink", eventScheduled: "bg-blue text-white", eventEnded: "bg-chalk text-ink", eventHidden: "bg-orange text-ink" };

function EventFields({ a, event }: { a: Dict["a"]; event?: StoreEvent }) {
  return (
    <>
      <label>
        {a.fTitleEn}
        <input name="title_en" required maxLength={120} defaultValue={event?.title_en} className="field" />
      </label>
      <label>
        {a.fTitleFr}
        <input name="title_fr" maxLength={120} defaultValue={event?.title_fr ?? ""} className="field" />
      </label>
      <label>
        {a.fTitleAr}
        <input name="title_ar" maxLength={120} dir="auto" defaultValue={event?.title_ar ?? ""} className="field" />
      </label>
      <label>
        {a.fLink}
        <input name="link" placeholder="/products" defaultValue={event?.link ?? ""} className="field" />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label>
          {a.fStarts}
          <input name="starts" type="date" defaultValue={toDay(event?.starts_at)} className="field" />
        </label>
        <label>
          {a.fEnds}
          <input name="ends" type="date" defaultValue={toDay(event?.ends_at)} className="field" />
        </label>
      </div>
      <label className="flex items-center gap-2">
        <input name="is_active" type="checkbox" defaultChecked={event?.is_active ?? true} />
        {a.fShowHome}
      </label>
    </>
  );
}

export default async function EventsPage() {
  await requireAdminPage();
  const { a } = await getT();
  const locale = await getLocale();

  const db = await createClient();
  const { data, error } = await db.from("events").select("*").order("starts_at", { ascending: false });
  const events = (data ?? []) as StoreEvent[];
  const now = new Date().toISOString();

  const live = events.filter((e) => status(e, now) === "eventLive").length;

  return (
    <main className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold">{a.eventsTitle}</h1>
        <p className="flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 text-sm text-chalk">
          <span className="tech text-lg text-lime">{live}/{events.length}</span>
          {a.eventLive}
        </p>
      </div>
      {error && <p role="alert" className="text-danger">{a.eventsLoadFailed}</p>}

      <div className="grid items-start gap-6 xl:grid-cols-[1fr_22rem]">
        <ul className="flex flex-col gap-4">
          {events.map((e) => {
            const state = status(e, now);
            const title = (locale === "ar" ? e.title_ar : locale === "fr" ? e.title_fr : null) || e.title_en;
            return (
              <li key={e.id} aria-label={e.title_en} className="overflow-hidden rounded-2xl border border-line bg-surface">
                <details className="group">
                  <summary className="relative flex aspect-[2/1] cursor-pointer list-none flex-col justify-between overflow-hidden bg-frame p-4 text-frame-fg sm:aspect-[3/1] [&::-webkit-details-marker]:hidden">
                    {e.image_url ? (
                      <Image src={e.image_url} alt="" fill sizes="(max-width: 768px) 100vw, 700px" className={`object-cover ${state === "eventLive" ? "" : "grayscale"}`} />
                    ) : (
                      <span aria-hidden className="texture-grid absolute inset-0" />
                    )}
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 to-black/10" />
                    <span className={`relative self-start rounded-full px-3 py-0.5 text-xs font-bold ${pill[state]}`}>{a[state]}</span>
                    <span className="relative flex items-end justify-between gap-3">
                      <span className="min-w-0">
                        <strong dir="auto" className="block truncate font-heading text-xl font-extrabold text-white">{title}</strong>
                        <span dir="ltr" className="block text-start text-xs text-white/80">
                          {toDay(e.starts_at)}{e.ends_at ? ` – ${toDay(e.ends_at)}` : ""}
                        </span>
                      </span>
                      <span aria-hidden className="text-white transition-transform group-open:rotate-180">▾</span>
                    </span>
                  </summary>
              <div className="flex flex-col gap-4 p-4">
                <ImageUpload
                  folder={`events/${e.id}`}
                  save={setEventImage.bind(null, e.id)}
                  label={e.image_url ? a.replaceBanner : a.addBanner}
                />
                <ActionForm action={saveEvent.bind(null, e.id)} submit={a.save} className="flex flex-col gap-3">
                  <EventFields a={a} event={e} />
                </ActionForm>
                <div>
                  <DeleteButton action={deleteEvent.bind(null, e.id)} confirmText={a.deleteEventConfirm(e.title_en)}>
                    {a.delete}
                  </DeleteButton>
                </div>
              </div>
                </details>
              </li>
            );
          })}
        </ul>

        <section className="rounded-2xl border-2 border-dashed border-blue bg-surface p-5">
          <h2 className="mb-4 text-xl font-extrabold">{a.newEvent}</h2>
          <ActionForm action={saveEvent.bind(null, null)} submit={a.createEvent} resetOnSuccess className="flex flex-col gap-3">
            <EventFields a={a} />
          </ActionForm>
        </section>
      </div>
    </main>
  );
}
