"use client";

import { useState, useTransition } from "react";
import { UserPlus } from "lucide-react";
import { createTutorAction } from "../actions/tutors";

export function AddTutorForm() {
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  function handleSubmit(formData: FormData) {
    setStatus(null);
    startTransition(async () => {
      const res = await createTutorAction(formData);
      if (res.ok) {
        setStatus({ type: "ok", text: `Added ${res.tutor.full_name} to tutors.` });
      } else {
        setStatus({ type: "err", text: res.error || "Could not add tutor." });
      }
    });
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
        <UserPlus className="h-5 w-5 text-indigo-600" />
        Add Tutor Profile
      </h2>
      <form action={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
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
