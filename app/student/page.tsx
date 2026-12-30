import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { TutorDirectory } from "../../src/components/TutorDirectory";
import { StudentBookingSection } from "../../src/components/StudentBookingSection";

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
              <p className="text-xs text-slate-500">
                Browse tutors and book a live tutoring session
              </p>
            </div>
          </div>
          <nav className="flex gap-4 text-sm font-medium text-slate-600">
            <Link href="/tutor" className="hover:text-indigo-700">
              Tutor View
            </Link>
            <Link href="/admin" className="hover:text-indigo-700">
              Admin View
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-6 py-10">
        {/* 1. Dynamic Booking Form (Dropdown populated from Supabase tutors) */}
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Loading booking form...
            </div>
          }
        >
          <StudentBookingSection />
        </Suspense>

        {/* 2. Dynamic Available Tutors Cards (Photos + Initials Fallback) */}
        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Loading available tutors...
            </div>
          }
        >
          <TutorDirectory title="Available Tutors" />
        </Suspense>
      </main>
    </div>
  );
}
