import Link from "next/link";
import { ArrowLeft, Calendar, DollarSign, Users, Video } from "lucide-react";

const upcomingSessions = [
  { id: "BK-1042", student: "Hamza Ali", subject: "IB Math HL", date: "Jan 2, 2027", time: "5:00 PM", status: "Confirmed" },
  { id: "BK-1048", student: "Mariam Zayed", subject: "Calculus", date: "Jan 3, 2027", time: "6:30 PM", status: "Confirmed" },
  { id: "BK-1049", student: "Bilal Ahmed", subject: "Algebra", date: "Jan 5, 2027", time: "4:00 PM", status: "Awaiting Admin" },
];

export default function TutorPortalPage() {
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
              <p className="text-xs text-slate-500">Logged in as: Dr. Ayesha Khan (Demo)</p>
            </div>
          </div>
          <nav className="flex gap-4 text-sm font-medium text-slate-600">
            <Link href="/student" className="hover:text-indigo-700">Student View</Link>
            <Link href="/admin" className="hover:text-indigo-700">Admin View</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-6 py-10">
        {/* KPIs */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">Active Students</p>
              <Users className="h-4 w-4 text-indigo-600" />
            </div>
            <p className="mt-2 text-2xl font-bold">12</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">This Month Earnings</p>
              <DollarSign className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 text-2xl font-bold">$1,120</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-500">Upcoming Sessions</p>
              <Calendar className="h-4 w-4 text-amber-600" />
            </div>
            <p className="mt-2 text-2xl font-bold">3</p>
          </div>
        </div>

        {/* Schedule Table */}
        <section>
          <h2 className="mb-4 text-lg font-bold text-slate-900">Upcoming Teaching Schedule</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Booking</th>
                  <th className="px-5 py-3">Student</th>
                  <th className="px-5 py-3">Subject</th>
                  <th className="px-5 py-3">Schedule</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {upcomingSessions.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-mono text-xs font-semibold">{s.id}</td>
                    <td className="px-5 py-4 font-medium">{s.student}</td>
                    <td className="px-5 py-4 text-slate-600">{s.subject}</td>
                    <td className="px-5 py-4 text-slate-600">{s.date} · {s.time}</td>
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
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700"
                      >
                        <Video className="h-3.5 w-3.5" /> Start Class
                      </button>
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
