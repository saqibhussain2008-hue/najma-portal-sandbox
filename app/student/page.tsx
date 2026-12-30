import Link from "next/link";
import { Calendar, Clock, Star, CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react";
import { createClient } from "../../src/lib/supabase/server";
import { createBookingFromForm } from "../../src/actions/booking";
import { DEMO_BOOKINGS, type PortalBooking } from "../../src/lib/demo-data";

export const dynamic = "force-dynamic";

const tutors = [
  { id: 1, name: "Dr. Ayesha Khan", subject: "Mathematics", rate: "$35/hr", rating: 4.9, nextSlot: "Thu, 5:00 PM" },
  { id: 2, name: "Tariq Mahmood", subject: "Physics", rate: "$30/hr", rating: 4.8, nextSlot: "Fri, 4:00 PM" },
  { id: 3, name: "Sara Al-Mansoor", subject: "IELTS / English", rate: "$28/hr", rating: 5.0, nextSlot: "Sat, 11:00 AM" },
];

async function submitBooking(formData: FormData) {
  "use server";
  await createBookingFromForm(formData);
}

export default async function StudentPortalPage() {
  let liveBookings: PortalBooking[] = [];
  let dbError = "";

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      dbError = error.message;
    } else if (data) {
      liveBookings = data.map((row) => ({
        id: String(row.id),
        booking_code: String(row.booking_code ?? "BK-LIVE"),
        student_name: String(row.student_name ?? "Student"),
        tutor_name: String(row.tutor_name ?? "Tutor"),
        subject: String(row.subject ?? "General"),
        session_date: String(row.session_date ?? ""),
        session_time: String(row.session_time ?? ""),
        amount: String(row.amount ?? "$30.00"),
        receipt_name: String(row.receipt_name ?? "uploaded_receipt.png"),
        status: String(row.status ?? "Pending Verification"),
        isDemo: false,
      }));
    }
  } catch {
    dbError = "Supabase connection unavailable; showing demo rows.";
  }

  const allBookings = [...liveBookings, ...DEMO_BOOKINGS];
  const pendingCount = allBookings.filter((b) => b.status === "Pending Verification").length;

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
        {dbError ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
            {dbError}
          </div>
        ) : null}

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Total Bookings (Live + Demo)</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{allBookings.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Live DB Bookings</p>
            <p className="mt-1 text-2xl font-bold text-emerald-700">{liveBookings.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Pending Receipts</p>
            <p className="mt-1 text-2xl font-bold text-amber-600">{pendingCount}</p>
          </div>
        </div>

        {/* Real Booking Form */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Create New Booking (Writes to Supabase)</h2>
          <form action={submitBooking} className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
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
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Book Slot
            </button>
          </form>
        </section>

        {/* My Bookings */}
        <section>
          <h2 className="mb-4 text-lg font-bold text-slate-900">Bookings Feed</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Booking ID</th>
                  <th className="px-5 py-3">Source</th>
                  <th className="px-5 py-3">Student</th>
                  <th className="px-5 py-3">Tutor</th>
                  <th className="px-5 py-3">Subject</th>
                  <th className="px-5 py-3">Date & Time</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {allBookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-mono text-xs font-semibold text-slate-700">{b.booking_code}</td>
                    <td className="px-5 py-4">
                      {b.isDemo ? (
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                          Demo
                        </span>
                      ) : (
                        <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                          Live
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-slate-700">{b.student_name}</td>
                    <td className="px-5 py-4 font-medium">{b.tutor_name}</td>
                    <td className="px-5 py-4 text-slate-600">{b.subject}</td>
                    <td className="px-5 py-4 text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" /> {b.session_date} · <Clock className="h-3.5 w-3.5" /> {b.session_time}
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
                <p className="mt-4 text-xs text-slate-500">Next available: <span className="font-medium text-slate-700">{t.nextSlot}</span></p>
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
