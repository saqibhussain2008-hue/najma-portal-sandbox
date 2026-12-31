"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { submitBookPageRequest } from "../actions/booking";

interface BookingFormProps {
  tutorName: string;
  tutorSubject?: string;
  tutorRate?: number;
  currencySymbol?: string;
}

export function BookingForm({
  tutorName,
  tutorSubject,
  tutorRate,
  currencySymbol = "$",
}: BookingFormProps) {
  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [receiptName, setReceiptName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [bookingId, setBookingId] = useState<string | null>(null);

  const safeRate =
    Number.isFinite(Number(tutorRate)) && Number(tutorRate) > 0
      ? Number(tutorRate)
      : 25;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    const res = await submitBookPageRequest({
      studentName,
      studentEmail,
      tutorName,
      subject: tutorSubject ?? "General",
      sessionDate: date,
      sessionTime: time,
      amount: `${currencySymbol}${safeRate.toFixed(2)}`,
      receiptName: receiptName || "uploaded_receipt.png",
    });

    setSubmitting(false);

    if (!res.ok) {
      setErrorMsg(res.error ?? "Could not save booking. Please try again.");
      return;
    }

    setBookingId(res.bookingCode ?? "BK-LIVE");
  }

  if (bookingId) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-white p-8 shadow-sm">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 text-emerald-600" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
              Booking Saved to Live Queue
            </p>
            <h2 className="mt-1 text-2xl font-bold text-[#0f233c]">
              Session Request Confirmed!
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Your booking reference is{" "}
              <span className="font-semibold text-[#0f233c]">{bookingId}</span>.
              It is now visible in the Admin Queue for receipt verification.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm sm:grid-cols-2">
          <div>
            <span className="text-xs text-slate-500">Tutor</span>
            <p className="font-semibold text-[#0f233c]">{tutorName}</p>
          </div>
          <div>
            <span className="text-xs text-slate-500">Student</span>
            <p className="font-semibold text-[#0f233c]">{studentName}</p>
          </div>
          <div>
            <span className="text-xs text-slate-500">Schedule</span>
            <p className="font-semibold text-[#0f233c]">
              {date} at {time}
            </p>
          </div>
          <div>
            <span className="text-xs text-slate-500">Receipt</span>
            <p className="font-semibold text-[#0f233c]">
              {receiptName || "uploaded_receipt.png"}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/admin"
            className="rounded-full bg-[#0f233c] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1a3457]"
          >
            View in Admin Queue
          </Link>
          <button
            type="button"
            onClick={() => setBookingId(null)}
            className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-[#0f233c] transition hover:border-[#ea8a24]"
          >
            Book Another Session
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ea8a24]">
        Najma &amp; Sons Booking
      </p>
      <h2 className="mt-2 text-2xl font-bold text-[#0f233c]">
        Reserve Your 1-on-1 Session
      </h2>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#ea8a24]/30 bg-[#ea8a24]/5 px-4 py-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#ea8a24]">
            Selected Tutor
          </p>
          <p className="text-base font-bold text-[#0f233c]">{tutorName}</p>
          {tutorSubject ? (
            <p className="text-xs text-slate-600">{tutorSubject}</p>
          ) : null}
        </div>
        <p className="text-lg font-bold text-[#0f233c]">
          {currencySymbol}
          {safeRate}
          <span className="text-xs font-normal text-slate-500"> / hr</span>
        </p>
      </div>

      {errorMsg ? (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMsg}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#0f233c]">
            Student Name
          </label>
          <input
            type="text"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            placeholder="e.g. Hamza Ali"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#0f233c] outline-none focus:border-[#ea8a24]"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#0f233c]">
            Student Email
          </label>
          <input
            type="email"
            value={studentEmail}
            onChange={(e) => setStudentEmail(e.target.value)}
            placeholder="student@example.com"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#0f233c] outline-none focus:border-[#ea8a24]"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#0f233c]">
            Preferred Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#0f233c] outline-none focus:border-[#ea8a24]"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#0f233c]">
            Preferred Time
          </label>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#0f233c] outline-none focus:border-[#ea8a24]"
            required
          />
        </div>

        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#0f233c]">
            Payment Receipt (PNG / JPG / PDF)
          </label>
          <input
            type="file"
            accept="image/*,.pdf"
            onChange={(e) => setReceiptName(e.target.files?.[0]?.name ?? "")}
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0f233c]"
          />
        </div>

        <div className="sm:col-span-2 mt-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-[#ea8a24] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d97706] disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Booking Request"}
          </button>
          <Link
            href="/student"
            className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-[#0f233c] transition hover:border-[#ea8a24]"
          >
            Back to Student Portal
          </Link>
        </div>
      </form>
    </div>
  );
}
