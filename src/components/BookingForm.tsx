"use client";

import { useState, useTransition } from "react";
import { createBookingFromForm } from "../actions/booking";

export function BookingForm() {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  function handleSubmit(formData: FormData) {
    setMessage(null);
    startTransition(async () => {
      const res = await createBookingFromForm(formData);
      if (res.ok) {
        setMessage({
          type: "ok",
          text: `Booked (${res.booking.booking_code}) — saved to Supabase.`,
        });
      } else {
        setMessage({ type: "err", text: res.error || "Failed to create booking." });
      }
    });
  }

  return (
    <form action={handleSubmit} className="mt-4 space-y-3">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <input
          name="student_name"
          required
          placeholder="Student Name"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <select
          name="tutor_name"
          defaultValue="Dr. Ayesha Khan"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="Dr. Ayesha Khan">Dr. Ayesha Khan</option>
          <option value="Tariq Mahmood">Tariq Mahmood</option>
          <option value="Sara Al-Mansoor">Sara Al-Mansoor</option>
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
          defaultValue="2027-01-06"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          name="session_time"
          required
          defaultValue="5:00 PM"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {isPending ? "Saving..." : "Book Slot"}
        </button>
      </div>
      {message ? (
        <p
          className={`text-xs font-medium ${
            message.type === "ok" ? "text-emerald-700" : "text-red-600"
          }`}
        >
          {message.text}
        </p>
      ) : null}
    </form>
  );
}
