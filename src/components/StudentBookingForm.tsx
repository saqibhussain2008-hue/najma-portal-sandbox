"use client";

import { useState, useTransition } from "react";
import { createBookingFromForm } from "../actions/booking";
import type { TutorOption } from "./StudentBookingSection";

const FALLBACK_TUTORS: TutorOption[] = [
  { id: "demo-1", full_name: "Dr. Ayesha Khan", subject: "Mathematics", hourly_rate: "$30.00" },
  { id: "demo-2", full_name: "Tariq Mahmood", subject: "Physics", hourly_rate: "$35.00" },
];

export function StudentBookingForm({ tutors }: { tutors: TutorOption[] }) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const options = tutors.length > 0 ? tutors : FALLBACK_TUTORS;

  function handleSubmit(formData: FormData) {
    setMessage(null);
    startTransition(async () => {
      const res = await createBookingFromForm(formData);
      if (res.ok) {
        setMessage({
          type: "ok",
          text: `Booked (${res.booking.booking_code}) for ${res.booking.tutor_name}!`,
        });
      } else {
        setMessage({
          type: "err",
          text: res.error || "Booking failed. Please try again.",
        });
      }
    });
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h2 className="text-lg font-bold text-slate-900">
        Create New Booking (Writes to Supabase)
      </h2>

      <form action={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <input
          name="student_name"
          required
          placeholder="Student Name"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />

        <select
          name="tutor_name"
          required
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
        >
          {options.map((t) => (
            <option key={t.id} value={t.full_name}>
              {t.full_name} ({t.subject})
            </option>
          ))}
        </select>

        <input
          name="subject"
          required
          placeholder="Subject (e.g. IB Math)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />

        <input
          name="session_date"
          type="date"
          required
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />

        <input
          name="session_time"
          required
          defaultValue="5:00 PM"
          placeholder="Time (e.g. 5:00 PM)"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />

        <button
          type="submit"
          disabled={isPending}
          className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-95 disabled:opacity-60"
        >
          {isPending ? "Saving..." : "Book Slot"}
        </button>
      </form>

      {message ? (
        <p
          className={`mt-3 text-xs font-medium ${
            message.type === "ok" ? "text-emerald-700" : "text-red-600"
          }`}
        >
          {message.text}
        </p>
      ) : null}
    </section>
  );
}
