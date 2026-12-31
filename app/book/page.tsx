import { Suspense } from "react";
import { PortalHeader } from "../../src/components/PortalHeader";
import { BookingForm } from "../../src/components/BookingForm";
import { getAllTutors } from "../../src/lib/tutors-data";

async function BookingLoader({
  searchParams,
}: {
  searchParams: Promise<{ tutor?: string }>;
}) {
  const params = await searchParams;
  const tutors = await getAllTutors();
  const matched = tutors.find((t) => t.id === params.tutor);

  return (
    <BookingForm
      tutorName={matched?.name ?? "Selected Tutor"}
      tutorSubject={matched?.subject}
      tutorRate={matched?.hourlyRate}
      currencySymbol={matched?.currencySymbol ?? "$"}
    />
  );
}

export default function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ tutor?: string }>;
}) {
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
          <BookingLoader searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}
