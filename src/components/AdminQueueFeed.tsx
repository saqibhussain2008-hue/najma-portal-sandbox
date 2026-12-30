import { CheckCircle2, XCircle, FileText } from "lucide-react";
import { createClient } from "../lib/supabase/server";
import { reviewBooking } from "../actions/admin";
import { DEMO_BOOKINGS, type PortalBooking } from "../lib/demo-data";
import { ActionButton } from "./ActionButton";

async function approveAction(formData: FormData) {
  "use server";
  const id = String(formData.get("bookingId") ?? "");
  if (id) await reviewBooking(id, "Confirmed");
}

async function rejectAction(formData: FormData) {
  "use server";
  const id = String(formData.get("bookingId") ?? "");
  if (id) await reviewBooking(id, "Rejected");
}

export async function AdminQueueFeed() {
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
    // Fallback to demo rows if DB is unreachable
  }

  const queue = [...liveBookings, ...DEMO_BOOKINGS];
  const pendingCount = queue.filter((q) => q.status === "Pending Verification").length;
  const approvedLiveCount = liveBookings.filter((q) => q.status === "Confirmed").length;

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Pending Reviews</p>
          <p className="mt-1 text-2xl font-bold text-amber-600">{pendingCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Approved (Live DB)</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">{approvedLiveCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Total Queue Items</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{queue.length}</p>
        </div>
      </div>

      <section>
        <h2 className="mb-4 text-lg font-bold text-slate-900">Bookings & Receipt Queue</h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Booking ID</th>
                <th className="px-5 py-3">Source</th>
                <th className="px-5 py-3">Student</th>
                <th className="px-5 py-3">Tutor</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Receipt</th>
                <th className="px-5 py-3 text-right">Decision</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {queue.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-mono text-xs font-semibold">{item.booking_code}</td>
                  <td className="px-5 py-4">
                    {item.isDemo ? (
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                        Demo
                      </span>
                    ) : (
                      <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                        Live
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 font-medium">{item.student_name}</td>
                  <td className="px-5 py-4 text-slate-600">{item.tutor_name}</td>
                  <td className="px-5 py-4 font-medium">{item.status}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600">
                      <FileText className="h-3.5 w-3.5" /> {item.receipt_name}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    {item.isDemo ? (
                      <span className="text-xs text-slate-400">Read-only demo</span>
                    ) : (
                      <div className="inline-flex items-center gap-2">
                        <form action={approveAction}>
                          <input type="hidden" name="bookingId" value={item.id} />
                          <ActionButton
                            pendingText="Approving..."
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                          </ActionButton>
                        </form>
                        <form action={rejectAction}>
                          <input type="hidden" name="bookingId" value={item.id} />
                          <ActionButton
                            pendingText="Rejecting..."
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                          >
                            <XCircle className="h-3.5 w-3.5" /> Reject
                          </ActionButton>
                        </form>
                      </div>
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
