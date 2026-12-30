import Link from "next/link";
import { ArrowLeft, CheckCircle2, XCircle, FileText, ShieldCheck } from "lucide-react";

const pendingQueue = [
  {
    id: "BK-1045",
    student: "Hamza Ali",
    tutor: "Tariq Mahmood",
    amount: "$30.00",
    submitted: "10 mins ago",
    receipt: "receipt_1045.png",
  },
  {
    id: "BK-1049",
    student: "Bilal Ahmed",
    tutor: "Dr. Ayesha Khan",
    amount: "$35.00",
    submitted: "1 hour ago",
    receipt: "bank_transfer_1049.pdf",
  },
];

export default function AdminPortalPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-slate-500 hover:text-slate-900">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                <ShieldCheck className="h-5 w-5 text-indigo-600" />
                Admin Approval Queue
              </h1>
              <p className="text-xs text-slate-500">Logged in as: Operations Admin (Demo)</p>
            </div>
          </div>
          <nav className="flex gap-4 text-sm font-medium text-slate-600">
            <Link href="/student" className="hover:text-indigo-700">Student View</Link>
            <Link href="/tutor" className="hover:text-indigo-700">Tutor View</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-10">
        {/* Summary */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Pending Receipt Reviews</p>
            <p className="mt-1 text-2xl font-bold text-amber-600">{pendingQueue.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Approved Today</p>
            <p className="mt-1 text-2xl font-bold text-emerald-600">8</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">Total Volume (Week)</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">$2,460</p>
          </div>
        </div>

        {/* Queue Table */}
        <section>
          <h2 className="mb-4 text-lg font-bold text-slate-900">Pending Payment Verifications</h2>
          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Booking ID</th>
                  <th className="px-5 py-3">Student</th>
                  <th className="px-5 py-3">Tutor</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3">Receipt</th>
                  <th className="px-5 py-3 text-right">Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {pendingQueue.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-mono text-xs font-semibold">{item.id}</td>
                    <td className="px-5 py-4 font-medium">{item.student}</td>
                    <td className="px-5 py-4 text-slate-600">{item.tutor}</td>
                    <td className="px-5 py-4 font-semibold">{item.amount}</td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600">
                        <FileText className="h-3.5 w-3.5" /> {item.receipt}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                        </button>
                        <button
                          type="button"
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                        >
                          <XCircle className="h-3.5 w-3.5" /> Reject
                        </button>
                      </div>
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
