import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { AdminQueueFeed } from "../../src/components/AdminQueueFeed";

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
              <p className="text-xs text-slate-500">Live rows can be approved/rejected; Demo rows are read-only</p>
            </div>
          </div>
          <nav className="flex gap-4 text-sm font-medium text-slate-600">
            <Link href="/student" className="hover:text-indigo-700">Student View</Link>
            <Link href="/tutor" className="hover:text-indigo-700">Tutor View</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-10">
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Loading admin queue...
            </div>
          }
        >
          <AdminQueueFeed />
        </Suspense>
      </main>
    </div>
  );
}
