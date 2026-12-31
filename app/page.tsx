import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, CalendarCheck, ShieldCheck, Video } from "lucide-react";
import { TutorDirectory } from "../src/components/TutorDirectory";
import { getAllTutors } from "../src/lib/tutors-data";
import { BRAND_CONFIG } from "../src/lib/brand-config";

async function FeaturedTutorsSection() {
  const tutors = await getAllTutors();
  return (
    <TutorDirectory
      title="Featured Tutors"
      tutors={tutors}
      brandName={BRAND_CONFIG.name}
    />
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-bold tracking-tight text-slate-900">
            Najma & Sons
          </Link>

          <nav className="flex items-center gap-5 text-sm font-medium text-slate-600">
            <Link href="/student" className="hover:text-[#ea8a24]">
              Student Portal
            </Link>
            <Link href="/tutor" className="hover:text-[#ea8a24]">
              Tutor Portal
            </Link>
            <Link href="/admin" className="hover:text-[#ea8a24]">
              Admin Queue
            </Link>
            <Link
              href="/student"
              className="rounded-lg bg-[#ea8a24] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#ea8a24]"
            >
              Book a Tutor
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-14 px-6 py-12">
        <section className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Live 1-on-1 Tutoring & Classroom Management
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              A single portal for students to discover vetted tutors, tutors to manage schedules
              and live classes, and admins to verify bookings and receipts.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/student"
                className="inline-flex items-center gap-2 rounded-lg bg-[#ea8a24] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ea8a24]"
              >
                Explore Student Portal <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/tutor"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Open Tutor Portal
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Open Admin Portal
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#ea8a24]" />
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Instant Slot Booking</h2>
                <p className="text-xs text-slate-500">
                  Pick a tutor, subject, date, and time backed by Supabase.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Receipt Verification</h2>
                <p className="text-xs text-slate-500">
                  Approve or reject bookings from a live admin queue.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Video className="mt-0.5 h-5 w-5 shrink-0 text-slate-800" />
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Live Classroom Ready</h2>
                <p className="text-xs text-slate-500">
                  Launch sessions with camera, mic, and screen-share controls.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
              Loading featured tutors...
            </div>
          }
        >
          <FeaturedTutorsSection />
        </Suspense>
      </main>
    </div>
  );
}
