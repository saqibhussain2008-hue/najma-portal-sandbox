import Link from "next/link";
import {
  BookOpen,
  ShieldCheck,
  Calendar,
  Star,
  ArrowRight,
  Users,
  GraduationCap,
  LayoutDashboard,
} from "lucide-react";

const featuredTutors = [
  {
    name: "Dr. Ayesha Khan",
    subject: "Mathematics (IB & A-Level)",
    rate: "$35/hr",
    rating: "4.9",
    reviews: 48,
    badge: "Top Rated",
  },
  {
    name: "Tariq Mahmood",
    subject: "Physics & Calculus",
    rate: "$30/hr",
    rating: "4.8",
    reviews: 34,
    badge: "Verified",
  },
  {
    name: "Sara Al-Mansoor",
    subject: "English & IELTS Prep",
    rate: "$28/hr",
    rating: "5.0",
    reviews: 62,
    badge: "Top Rated",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-indigo-700">
            <GraduationCap className="h-7 w-7" />
            <span>GS Tutor</span>
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <Link href="/student" className="hover:text-indigo-700">
              Student Portal
            </Link>
            <Link href="/tutor" className="hover:text-indigo-700">
              Tutor Portal
            </Link>
            <Link href="/admin" className="hover:text-indigo-700">
              Admin Queue
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/student"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Book a Tutor
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-4 py-1.5 text-xs font-semibold text-indigo-700">
          <ShieldCheck className="h-4 w-4" />
          Verified Online Tutoring Marketplace
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          Find the right tutor, book instantly, and track every session.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
          A single portal for students to discover vetted tutors, tutors to manage schedules and payouts, and admins to verify bookings and receipts.
        </p>

        {/* Quick Portal Switcher */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/student"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            <Users className="h-4 w-4" />
            Explore Student Portal
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/tutor"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
          >
            <BookOpen className="h-4 w-4" />
            Open Tutor Portal
          </Link>
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-100"
          >
            <LayoutDashboard className="h-4 w-4" />
            Open Admin Portal
          </Link>
        </div>
      </section>

      {/* Featured Tutors */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured Tutors</h2>
            <p className="mt-1 text-sm text-slate-600">Sample profiles for walkthrough purposes</p>
          </div>
          <Link href="/student" className="text-sm font-semibold text-indigo-600 hover:underline">
            View all →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredTutors.map((tutor) => (
            <div
              key={tutor.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">{tutor.name}</h3>
                  <p className="text-sm text-slate-600">{tutor.subject}</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  {tutor.badge}
                </span>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="flex items-center gap-1 text-sm font-medium text-slate-700">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {tutor.rating} ({tutor.reviews})
                </span>
                <span className="text-base font-bold text-indigo-700">{tutor.rate}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-2xl font-bold text-slate-900">How GS Tutor Works</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">1. Choose a Tutor</h3>
              <p className="mt-2 text-sm text-slate-600">
                Filter verified tutors by subject, hourly rate, and availability.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">2. Book & Upload Receipt</h3>
              <p className="mt-2 text-sm text-slate-600">
                Reserve a time slot and submit payment proof for quick verification.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">3. Admin Approval</h3>
              <p className="mt-2 text-sm text-slate-600">
                Admins confirm receipts and unlock live session links automatically.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
