import { Suspense } from "react";
import Link from "next/link";
import { PortalHeader } from "../../src/components/PortalHeader";

function BookingFormContent() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ea8a24]">
        Najma &amp; Sons Booking
      </p>
      <h2 className="mt-2 text-2xl font-bold text-[#0f233c]">
        Reserve Your 1-on-1 Session
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Select your preferred slot and upload your payment receipt for quick admin verification.
      </p>

      <form className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#0f233c]">Student Name</label>
          <input
            type="text"
            placeholder="e.g. Hamza Ali"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#0f233c] outline-none focus:border-[#ea8a24]"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#0f233c]">Student Email</label>
          <input
            type="email"
            placeholder="student@example.com"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#0f233c] outline-none focus:border-[#ea8a24]"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#0f233c]">Preferred Date</label>
          <input
            type="date"
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#0f233c] outline-none focus:border-[#ea8a24]"
            required
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#0f233c]">Preferred Time</label>
          <input
            type="time"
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
            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-[#0f233c]"
          />
        </div>

        <div className="sm:col-span-2 mt-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="rounded-full bg-[#ea8a24] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#d97706]"
          >
            Submit Booking Request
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

export default function BookPage() {
  return (
    <div className="min-h-screen bg-[#f8f9fb] text-[#0f233c]">
      <PortalHeader
        active="student"
        title="Book a Session"
        subtitle="Schedule a 1-on-1 tutoring slot and submit verification"
      />
      <main className="mx-auto max-w-4xl px-6 py-10">
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Loading booking form...
            </div>
          }
        >
          <BookingFormContent />
        </Suspense>
      </main>
    </div>
  );
}
