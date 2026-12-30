import { Calendar, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { createClient } from "../lib/supabase/server";
import { DEMO_BOOKINGS, type PortalBooking } from "../lib/demo-data";

export async function StudentBookingsFeed() {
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
    <div className="space-y-8">
      {dbError ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          {dbError}
        </div>
      ) : null}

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
    </div>
  );
}
