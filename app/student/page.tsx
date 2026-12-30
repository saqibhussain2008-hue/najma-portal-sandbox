import Link from "next/link";
import { Calendar, Clock, Star, CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react";

const tutors = [
  { id: 1, name: "Dr. Ayesha Khan", subject: "Mathematics", rate: "$35/hr", rating: 4.9, nextSlot: "Thu, 5:00 PM" },
  { id: 2, name: "Tariq Mahmood", subject: "Physics", rate: "$30/hr", rating: 4.8, nextSlot: "Fri, 4:00 PM" },
  { id: 3, name: "Sara Al-Mansoor", subject: "IELTS / English", rate: "$28/hr", rating: 5.0, nextSlot: "Sat, 11:00 AM" },
];

const bookings = [
  { id: "BK-1042", tutor: "Dr. Ayesha Khan", subject: "IB Math HL", date: "Jan 2, 2027", time: "5:00 PM", status: "Confirmed" },
  { id: "BK-1045", tutor: "Tariq Mahmood", subject: "Mechanics", date: "Jan 4, 2027", time: "4:00 PM", status: "Pending Verification" },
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
              <p className="text-xs text-slate-500">Logged in as: Hamza Ali (Demo)</p>
            </div>
          </div>
          <nav className="flex gap-4 text-sm font-medium text-slate-600">
            <Link href="/tutor" className="hover:text-indigo-700">Tutor View</Link>
            <Link href="/admin" className="hover:text-indigo-700">Admin View</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-6 py-10">
        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Upcoming Sessions</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">2</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Completed Hours</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">14 hrs</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Pending Receipts</p>
            <p className="mt-1 text-2xl font-bold text-amber-600">1</p>
          </div>
        </div>

        {/* My Bookings */}
        <section>
          <h2 className="mb-4 text-lg font-bold text-slate-900">My Bookings</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Booking ID</th>
                  <th className="px-5 py-3">Tutor</th>
                  <th className="px-5 py-3">Subject</th>
                  <th className="px-5 py-3">Date & Time</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-700">{b.id}</td>
                    <td className="px-5 py-4 font-medium">{b.tutor}</td>
                    <td className="px-5 py-4 text-slate-600">{b.subject}</td>
                    <td className="px-5 py-4 text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" /> {b.date} · <Clock className="h-3.5 w-3.5" /> {b.time}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {b.status === "Confirmed" ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Confirmed
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                          <AlertCircle className="h-3.5 w-3.5" /> {b.status}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Browse Tutors */}
        <section>
          <h2 className="mb-4 text-lg font-bold text-slate-900">Find & Book a Tutor</h2>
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
                <p className="mt-4 text-xs text-slate-500">Next available: <span className="font-medium text-slate-700">{t.nextSlot}</span></p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="font-bold text-indigo-700">{t.rate}</span>
                  <button
                    type="button"
                    className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                  >
                    Book Slot
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
