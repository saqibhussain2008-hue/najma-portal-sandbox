import Link from "next/link";
import { ArrowLeft, Calendar, DollarSign, Users } from "lucide-react";
import { createClient } from "../../src/lib/supabase/server";
import { DEMO_BOOKINGS, type PortalBooking } from "../../src/lib/demo-data";
import { StartClassModal } from "../../src/components/StartClassModal";

export const dynamic = "force-dynamic";

export default async function TutorPortalPage() {
  let liveBookings: PortalBooking[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) {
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
    // Fallback to demo rows
  }

  const sessions = [...liveBookings, ...DEMO_BOOKINGS];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-slate-500 hover:text-slate-900">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Tutor Portal</h1>
              <p className="text-xs text-slate-500">Live Supabase + Demo schedule</p>
            </div>
          </div>
          <nav className="flex gap-4 text-sm font-medium text-slate-600">
            <Link href="/student" className="hover:text-indigo-700">Student View</Link>
            <Link href="/admin" className="hover:text-indigo-700">Admin View</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-6 py-10">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">Total Sessions (Live + Demo)</p>
              <Users className="h-4 w-4 text-indigo-600" />
            </div>
            <p className="mt-2 text-2xl font-bold">{sessions.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">Live DB Sessions</p>
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-2xl font-bold">{liveBookings.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">Confirmed</p>
              <Calendar className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2 text-2xl font-bold">
              {sessions.filter((s) => s.status === "Confirmed").length}
            </p>
          </div>
        </div>

        <section>
          <h2 className="mb-4 text-lg font-bold text-slate-900">Teaching Schedule</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Booking</th>
                  <th className="px-5 py-3">Source</th>
                  <th className="px-5 py-3">Student</th>
                  <th className="px-5 py-3">Tutor</th>
                  <th className="px-5 py-3">Subject</th>
                  <th className="px-5 py-3">Schedule</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sessions.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-mono text-xs font-semibold">{s.booking_code}</td>
                    <td className="px-5 py-4">
                      {s.isDemo ? (
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                          Demo
                        </span>
                      ) : (
                        <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                          Live
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4 font-medium">{s.student_name}</td>
                    <td className="px-5 py-4 text-slate-600">{s.tutor_name}</td>
                    <td className="px-5 py-4 text-slate-600">{s.subject}</td>
                    <td className="px-5 py-4 text-slate-600">
                      {s.session_date} · {s.session_time}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          s.status === "Confirmed"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <StartClassModal
                        bookingCode={s.booking_code}
                        studentName={s.student_name}
                        subject={s.subject}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
