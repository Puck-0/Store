import Image from "next/image";
import { notFound } from "next/navigation";
import { ActionForm } from "@/components/admin/action-form";
import { DeleteButton } from "@/components/admin/delete-button";
import { ImageUpload } from "@/components/admin/image-upload";
import { getProfile } from "@/lib/auth";
import { toDay } from "@/lib/marketing-input";
import { createClient } from "@/lib/supabase/server";
import type { StoreEvent } from "@/lib/types";
import { deleteEvent, saveEvent, setEventImage } from "./actions";

function status(e: StoreEvent, now: string) {
  if (!e.is_active) return "Hidden";
  if (new Date(e.starts_at).toISOString() > now) return "Scheduled";
  if (e.ends_at && new Date(e.ends_at).toISOString() < now) return "Ended";
  return "Live";
}

function EventFields({ event }: { event?: StoreEvent }) {
  return (
    <>
      <label>
        Title (English)
        <input name="title_en" required maxLength={120} defaultValue={event?.title_en} className="field" />
      </label>
      <label>
        Title (French, optional)
        <input name="title_fr" maxLength={120} defaultValue={event?.title_fr ?? ""} className="field" />
      </label>
      <label>
        Title (Arabic, optional)
        <input name="title_ar" maxLength={120} dir="auto" defaultValue={event?.title_ar ?? ""} className="field" />
      </label>
      <label>
        Link (optional)
        <input name="link" placeholder="/products" defaultValue={event?.link ?? ""} className="field" />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label>
          Starts (UTC)
          <input name="starts" type="date" defaultValue={toDay(event?.starts_at)} className="field" />
        </label>
        <label>
          Ends (optional)
          <input name="ends" type="date" defaultValue={toDay(event?.ends_at)} className="field" />
        </label>
      </div>
      <label className="flex items-center gap-2">
        <input name="is_active" type="checkbox" defaultChecked={event?.is_active ?? true} />
        Show on the home page
      </label>
    </>
  );
}

export default async function EventsPage() {
  if ((await getProfile())?.role !== "admin") notFound();

  const db = await createClient();
  const { data, error } = await db.from("events").select("*").order("starts_at", { ascending: false });
  const events = (data ?? []) as StoreEvent[];
  const now = new Date().toISOString();

  return (
    <main className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Home page events</h1>
      {error && <p role="alert" className="text-red-500">Could not load events.</p>}

      <ul className="flex flex-col gap-3">
        {events.map((e) => (
          <li key={e.id} aria-label={e.title_en} className="rounded border p-4">
            <details>
              <summary className="cursor-pointer">
                <strong>{e.title_en}</strong> · {status(e, now)}
              </summary>
              <div className="mt-4 flex flex-col gap-4">
                {e.image_url && (
                  <span className="relative block aspect-[3/1] w-full overflow-hidden rounded border">
                    <Image src={e.image_url} alt="" fill sizes="(max-width: 768px) 100vw, 700px" className="object-cover" />
                  </span>
                )}
                <ImageUpload
                  folder={`events/${e.id}`}
                  save={setEventImage.bind(null, e.id)}
                  label={e.image_url ? "Replace banner image" : "Add banner image (wide)"}
                />
                <ActionForm action={saveEvent.bind(null, e.id)} submit="Save" className="flex flex-col gap-3">
                  <EventFields event={e} />
                </ActionForm>
                <div>
                  <DeleteButton action={deleteEvent.bind(null, e.id)} confirmText={`Delete event "${e.title_en}"?`}>
                    Delete
                  </DeleteButton>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>

      <section className="rounded border border-dashed p-4">
        <h2 className="mb-3 font-bold">New event</h2>
        <ActionForm
          action={saveEvent.bind(null, null)}
          submit="Create event"
          resetOnSuccess
          className="flex flex-col gap-3"
        >
          <EventFields />
        </ActionForm>
      </section>
    </main>
  );
}
