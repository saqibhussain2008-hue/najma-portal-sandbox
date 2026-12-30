import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, Star } from "lucide-react";
import { BookingForm } from "../../src/components/BookingForm";
import { StudentBookingsFeed } from "../../src/components/StudentBookingsFeed";

const tutors = [
  { id: 1, name: "Dr. Ayesha Khan", subject: "Mathematics", rate: "$35/hr", rating: 4.9, nextSlot: "Thu, 5:00 PM" },
  { id: 2, name: "Tariq Mahmood", subject: "Physics", rate: "$30/hr", rating: 4.8, nextSlot: "Fri, 4:00 PM" },
  { id: 3, name: "Sara Al-Mansoor", subject: "IELTS / English", rate: "$28/hr", rating: 5.0, nextSlot: "Sat, 11:00 AM" },
];

export default function StudentPortalPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-slate-500 hover:text-slate-900">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Student Portal</h1>
              <p className="text-xs text-slate-500">Live Supabase + Demo rows enabled</p>
            </div>
          </div>
          <nav className="flex gap-4 text-sm font-medium text-slate-600">
            <Link href="/tutor" className="hover:text-indigo-700">Tutor View</Link>
            <Link href="/admin" className="hover:text-indigo-700">Admin View</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-6 py-10">
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Create New Booking (Writes to Supabase)</h2>
          <BookingForm />
        </section>

        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Loading live bookings...
            </div>
          }
        >
          <StudentBookingsFeed />
        </Suspense>

        <section>
          <h2 className="mb-4 text-lg font-bold text-slate-900">Featured Tutors</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {tutors.map((t) => (
              <div key={t.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">{t.name}</h3>
                    <p className="text-sm text-slate-600">{t.subject}</p>
                  </div>
                  <span className="flex items-center gap-1 text-xs font-semibold text-slate-700">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {t.rating}
                  </span>
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  Next available: <span className="font-medium text-slate-700">{t.nextSlot}</span>
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="font-bold text-indigo-700">{t.rate}</span>
                  <span className="text-xs text-slate-500">Use form above to book</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
