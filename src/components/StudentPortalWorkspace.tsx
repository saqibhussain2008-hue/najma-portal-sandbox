"use client";

import { useRef, useState, useTransition } from "react";
import { Star, X, Clock, Globe, Award, BookOpen } from "lucide-react";
import { createBookingFromForm } from "../actions/booking";
import type { TutorProfile } from "./TutorDirectoryClient";

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function StudentPortalWorkspace({ tutors }: { tutors: TutorProfile[] }) {
  const [selectedTutorName, setSelectedTutorName] = useState(tutors[0]?.full_name ?? "");
  const [profileModal, setProfileModal] = useState<TutorProfile | null>(null);
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const formRef = useRef<HTMLDivElement | null>(null);

  function pickTutorForBooking(tutor: TutorProfile) {
    setSelectedTutorName(tutor.full_name);
    setProfileModal(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleSubmit(formData: FormData) {
    setMessage(null);
    formData.set("tutor_name", selectedTutorName);
    startTransition(async () => {
      const res = await createBookingFromForm(formData);
      if (res.ok) {
        setMessage({
          type: "ok",
          text: `Booked (${res.booking.booking_code}) with ${selectedTutorName}!`,
        });
      } else {
        setMessage({
          type: "err",
          text: res.error || "Booking failed. Please try again.",
        });
      }
    });
  }

  return (
    <div className="space-y-10">
      <div ref={formRef}>
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">
            Create New Booking (Writes to Supabase)
          </h2>

          <form action={handleSubmit} className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            <input
              name="student_name"
              required
              placeholder="Student Name"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />

            <select
              name="tutor_name"
              required
              value={selectedTutorName}
              onChange={(e) => setSelectedTutorName(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              {tutors.map((t) => (
                <option key={t.id} value={t.full_name}>
                  {t.full_name} — {t.subject}
                </option>
              ))}
            </select>

            <input
              name="subject"
              required
              placeholder="Subject (e.g. IB Math)"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />

            <input
              name="session_date"
              type="date"
              required
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />

            <input
              name="session_time"
              required
              defaultValue="5:00 PM"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />

            <button
              type="submit"
              disabled={isPending}
              className="cursor-pointer rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {isPending ? "Saving..." : "Book Slot"}
            </button>
          </form>

          {message ? (
            <p
              className={`mt-3 text-xs font-medium ${
                message.type === "ok" ? "text-emerald-700" : "text-red-600"
              }`}
            >
              {message.text}
            </p>
          ) : null}
        </section>
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Available Tutors</h2>
          <span className="text-xs font-medium text-slate-500">{tutors.length} tutors</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tutors.map((tutor) => (
            <div
              key={tutor.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300"
            >
              <button
                type="button"
                onClick={() => setProfileModal(tutor)}
                className="flex cursor-pointer items-center gap-3 text-left"
              >
                {tutor.avatar_url ? (
                  <img
                    src={tutor.avatar_url}
                    alt={tutor.full_name}
                    className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-slate-100"
                  />
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                    {getInitials(tutor.full_name)}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-bold text-slate-900">{tutor.full_name}</h3>
                  <p className="truncate text-xs font-medium text-indigo-600">{tutor.subject}</p>
                  <div className="mt-1 flex items-center gap-2 text-xs">
                    {tutor.reviews_count > 0 ? (
                      <>
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-600">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {tutor.rating.toFixed(1)}
                        </span>
                        <span className="text-slate-400">({tutor.reviews_count})</span>
                      </>
                    ) : (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                        New Tutor
                      </span>
                    )}
                  </div>
                </div>
              </button>

              <p className="mt-3 line-clamp-2 text-xs text-slate-600">{tutor.bio}</p>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                <span className="font-bold text-slate-900">{tutor.hourly_rate} / hr</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setProfileModal(tutor)}
                    className="cursor-pointer font-semibold text-slate-600 hover:text-slate-900"
                  >
                    Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => pickTutorForBooking(tutor)}
                    className="cursor-pointer rounded-md bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-700 hover:bg-indigo-100"
                  >
                    Select
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {profileModal ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setProfileModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                {profileModal.avatar_url ? (
                  <img
                    src={profileModal.avatar_url}
                    alt={profileModal.full_name}
                    className="h-20 w-20 rounded-full object-cover ring-2 ring-indigo-100"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-xl font-bold text-indigo-700">
                    {getInitials(profileModal.full_name)}
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{profileModal.full_name}</h3>
                  <p className="text-sm font-semibold text-indigo-600">{profileModal.subject}</p>
                  {profileModal.reviews_count > 0 ? (
                    <p className="mt-1 text-xs text-amber-600">
                      ★ {profileModal.rating.toFixed(1)} ({profileModal.reviews_count} reviews)
                    </p>
                  ) : (
                    <p className="mt-1 text-xs font-semibold text-emerald-700">
                      New Tutor · No reviews yet
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setProfileModal(null)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid gap-3 rounded-xl bg-slate-50 p-4 text-xs text-slate-700 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-indigo-600" />
                <span>
                  {profileModal.experience_years > 0
                    ? `${profileModal.experience_years}+ yrs experience`
                    : "New instructor"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-indigo-600" />
                <span>{profileModal.languages}</span>
              </div>
              <div className="flex items-center gap-2 sm:col-span-2">
                <Clock className="h-4 w-4 text-indigo-600" />
                <span>{profileModal.availability}</span>
              </div>
            </div>

            <div className="mt-4">
              <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase text-slate-500">
                <BookOpen className="h-3.5 w-3.5" /> About Tutor
              </h4>
              <p className="mt-1.5 text-sm text-slate-700">{profileModal.bio}</p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-lg font-bold text-slate-900">{profileModal.hourly_rate} / hr</span>
              <button
                type="button"
                onClick={() => pickTutorForBooking(profileModal)}
                className="cursor-pointer rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Book Slot with {profileModal.full_name.split(" ")[0]}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
