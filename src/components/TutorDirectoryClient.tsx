"use client";

import { useState } from "react";
import { Star, X, Clock, Globe, Award, BookOpen } from "lucide-react";

export type TutorProfile = {
  id: string;
  full_name: string;
  subject: string;
  hourly_rate: string;
  bio: string;
  avatar_url: string | null;
  rating: number;
  reviews_count: number;
  experience_years: number;
  languages: string;
  availability: string;
};

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function TutorDirectoryClient({
  tutors,
  title = "Available Tutors",
}: {
  tutors: TutorProfile[];
  title?: string;
}) {
  const [selected, setSelected] = useState<TutorProfile | null>(null);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">{title}</h2>
        <span className="text-xs font-medium text-slate-500">
          {tutors.length} {tutors.length === 1 ? "tutor" : "tutors"}
        </span>
      </div>

      {tutors.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
          No tutors added yet. Use the Admin Portal to add tutor profiles.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tutors.map((tutor) => (
            <button
              key={tutor.id}
              type="button"
              onClick={() => setSelected(tutor)}
              className="flex cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                {tutor.avatar_url ? (
                  <img
                    src={tutor.avatar_url}
                    alt={tutor.full_name}
                    className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-slate-100"
                  />
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                    {getInitials(tutor.full_name) || "T"}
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
                        <span className="text-slate-400">({tutor.reviews_count} reviews)</span>
                      </>
                    ) : (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                        New Tutor
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {tutor.bio ? (
                <p className="mt-3 line-clamp-2 text-xs text-slate-600">{tutor.bio}</p>
              ) : null}

              <div className="mt-4 flex w-full items-center justify-between border-t border-slate-100 pt-3 text-xs">
                <span className="font-bold text-slate-900">{tutor.hourly_rate} / hr</span>
                <span className="font-semibold text-indigo-600">View Profile →</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                {selected.avatar_url ? (
                  <img
                    src={selected.avatar_url}
                    alt={selected.full_name}
                    className="h-20 w-20 rounded-full object-cover ring-2 ring-indigo-100"
                  />
                ) : (
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-xl font-bold text-indigo-700">
                    {getInitials(selected.full_name) || "T"}
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{selected.full_name}</h3>
                  <p className="text-sm font-semibold text-indigo-600">{selected.subject}</p>
                  <div className="mt-1 flex items-center gap-2 text-xs">
                    {selected.reviews_count > 0 ? (
                      <>
                        <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                          {selected.rating.toFixed(1)}
                        </span>
                        <span className="text-slate-500">
                          ({selected.reviews_count} verified reviews)
                        </span>
                      </>
                    ) : (
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-700">
                        New Tutor · No reviews yet
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid gap-3 rounded-xl bg-slate-50 p-4 text-xs text-slate-700 sm:grid-cols-2">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-indigo-600" />
                <span>
                  {selected.experience_years > 0 ? (
                    <>
                      <strong>{selected.experience_years}+ years</strong> teaching experience
                    </>
                  ) : (
                    <span>New instructor</span>
                  )}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-indigo-600" />
                <span>{selected.languages}</span>
              </div>
              <div className="flex items-center gap-2 sm:col-span-2">
                <Clock className="h-4 w-4 text-indigo-600" />
                <span>{selected.availability}</span>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
                <BookOpen className="h-3.5 w-3.5" /> About Tutor
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {selected.bio || "Experienced subject specialist focused on concept clarity and exam readiness."}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <div>
                <p className="text-xs text-slate-500">Hourly Rate</p>
                <p className="text-lg font-bold text-slate-900">{selected.hourly_rate}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelected(null);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="cursor-pointer rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-700 active:scale-95"
              >
                Book Slot with {selected.full_name.split(" ")[0]}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
