import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { AddTutorForm } from "../../src/components/AddTutorForm";
import { TutorDirectory } from "../../src/components/TutorDirectory";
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
              <h1 className="text-xl font-bold text-slate-900">Admin Portal</h1>
              <p className="text-xs text-slate-500">
                Manage tutor profiles & review live bookings
              </p>
            </div>
          </div>
          <nav className="flex gap-4 text-sm font-medium text-slate-600">
            <Link href="/student" className="hover:text-indigo-700">
              Student View
            </Link>
            <Link href="/tutor" className="hover:text-indigo-700">
              Tutor View
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-6 py-10">
        {/* 1. Add Tutor Profile Form (Client Component) */}
        <AddTutorForm />

        {/* 2. Registered Tutors Directory (Server Component in Suspense) */}
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Loading tutor directory...
            </div>
          }
        >
          <TutorDirectory title="Registered Tutors" />
        </Suspense>

        {/* 3. Bookings & Receipt Approval Queue (Server Component in Suspense) */}
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Loading approval queue...
            </div>
          }
        >
          <AdminQueueFeed />
        </Suspense>
      </main>
    </div>
  );
}
