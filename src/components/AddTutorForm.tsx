"use client";

import { useState, useTransition } from "react";
import { UserPlus } from "lucide-react";
import { createClient } from "@supabase/supabase-js";
import { createTutorAction } from "../actions/tutors";

function getBrowserSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) return null;
  return createClient(url, key);
}

export function AddTutorForm() {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setStatus(null);

    startTransition(async () => {
      try {
        const photo = formData.get("photo") as File | null;
        let avatarUrl = "";

        if (photo && photo.size > 0) {
          if (photo.size > 3 * 1024 * 1024) {
            setStatus({ type: "err", text: "Photo 3MB se chhoti rakhein." });
            return;
          }

          const sb = getBrowserSupabase();
          if (sb) {
            const ext = (photo.name.split(".").pop() || "jpg")
              .toLowerCase()
              .replace(/[^a-z0-9]/g, "");
            const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
            const { error: upErr } = await sb.storage
              .from("tutor-avatars")
              .upload(path, photo, { contentType: photo.type || "image/jpeg", upsert: false });

            if (!upErr) {
              const { data } = sb.storage.from("tutor-avatars").getPublicUrl(path);
              avatarUrl = data.publicUrl;
            } else {
              setStatus({
                type: "err",
                text: `Storage upload failed (${upErr.message}). Saving tutor without custom photo...`,
              });
            }
          }
        }

        const payload = new FormData();
        payload.set("full_name", String(formData.get("full_name") ?? ""));
        payload.set("subject", String(formData.get("subject") ?? ""));
        payload.set("hourly_rate", String(formData.get("hourly_rate") ?? "$30.00"));
        payload.set("bio", String(formData.get("bio") ?? ""));
        payload.set("avatar_url", avatarUrl);

        const res = await createTutorAction(payload);
        if (res.ok) {
          form.reset();
          setStatus({ type: "ok", text: `Added ${res.tutor.full_name}.` });
        } else {
          setStatus({ type: "err", text: res.error || "Could not add tutor." });
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Unexpected error while saving.";
        setStatus({ type: "err", text: msg });
      }
    });
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
        <UserPlus className="h-5 w-5 text-indigo-600" />
        Add Tutor Profile
      </h2>
      <form onSubmit={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <input
          name="full_name"
          required
          placeholder="Full Name (e.g. Ms. Hina Raza)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          name="subject"
          required
          placeholder="Subject (e.g. Physics)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          name="hourly_rate"
          defaultValue="$35.00"
          placeholder="Rate (e.g. $35.00)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          name="photo"
          type="file"
          accept="image/*"
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-600"
        />
        <button
          type="submit"
          disabled={isPending}
          className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {isPending ? "Saving..." : "Add Tutor"}
        </button>
        <input
          name="bio"
          placeholder="Short bio (optional)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2 lg:col-span-5"
        />
      </form>
      {status ? (
        <p
          className={`mt-3 text-xs font-medium ${
            status.type === "ok" ? "text-emerald-700" : "text-red-600"
          }`}
        >
          {status.text}
        </p>
      ) : null}
    </section>
  );
}
