"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { TutorRecord } from "../types/tutor";

type FilterOption = "all" | "live" | "demo";

interface TutorDirectoryProps {
  tutors?: TutorRecord[];
  brandName?: string;
  title?: string;
}

export function TutorDirectory({
  tutors = [],
  brandName = "NajmanSons",
  title = "Browse Tutors",
}: TutorDirectoryProps) {
  const [sourceFilter, setSourceFilter] = useState<FilterOption>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const counts = useMemo(() => {
    const live = tutors.filter((t) => t.source === "live").length;
    const demo = tutors.filter((t) => t.source === "demo").length;
    return {
      all: tutors.length,
      live,
      demo,
    };
  }, [tutors]);

  const filteredTutors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return tutors.filter((tutor) => {
      const matchesSource =
        sourceFilter === "all" || tutor.source === sourceFilter;

      const matchesSearch =
        !q ||
        tutor.name.toLowerCase().includes(q) ||
        tutor.subject.toLowerCase().includes(q) ||
        tutor.bio.toLowerCase().includes(q);

      return matchesSource && matchesSearch;
    });
  }, [tutors, sourceFilter, searchQuery]);

  const tabs: { id: FilterOption; label: string; count: number }[] = [
    { id: "all", label: "All", count: counts.all },
    { id: "live", label: "Live DB", count: counts.live },
    { id: "demo", label: "Demo", count: counts.demo },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#ea8a24]">
            {brandName} Directory
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Filter between live Supabase records and seeded demo profiles.
          </p>
        </div>

        {/* Search Input */}
        <div className="w-full md:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or subject..."
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#ea8a24] focus:outline-none focus:ring-2 focus:ring-[#ea8a24]/20"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {tabs.map((tab) => {
          const isActive = sourceFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSourceFilter(tab.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                isActive
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filteredTutors.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
          <p className="text-sm font-medium text-slate-700">
            No tutors matched your filter.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {sourceFilter === "live"
              ? "Add a tutor in the Admin portal to see Live DB records here."
              : "Try clearing your search or switching tabs."}
          </p>
          <button
            type="button"
            onClick={() => {
              setSourceFilter("all");
              setSearchQuery("");
            }}
            className="mt-4 cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTutors.map((tutor) => (
            <article
              key={`${tutor.source}-${tutor.id}`}
              className="relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
            >
              {/* Source Badge */}
              <span
                className={`absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
                  tutor.source === "live"
                    ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
                    : "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    tutor.source === "live" ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />
                {tutor.source === "live" ? "Live DB" : "Demo"}
              </span>

              <div>
                {/* Avatar + Name */}
                <div className="flex items-center gap-3 pr-20">
                  {tutor.avatarUrl ? (
                    <img
                      src={tutor.avatarUrl}
                      alt={tutor.name}
                      className="h-12 w-12 rounded-full object-cover ring-1 ring-slate-200"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-[#ea8a24]">
                      {tutor.name
                        .split(" ")
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join("")
                        .toUpperCase()}
                    </div>
                  )}
                  <div>
                    <h2 className="text-base font-semibold text-slate-900">
                      {tutor.name}
                    </h2>
                    <p className="text-xs font-medium text-[#ea8a24]">
                      {tutor.subject}
                    </p>
                  </div>
                </div>

                <p className="mt-4 line-clamp-3 text-sm text-slate-600">
                  {tutor.bio}
                </p>

                <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
                  {tutor.rating ? <span>★ {tutor.rating.toFixed(1)}</span> : null}
                  {tutor.experienceYears ? (
                    <span>{tutor.experienceYears} yrs exp.</span>
                  ) : null}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <div>
                  <span className="text-lg font-bold text-slate-900">
                    {tutor.currencySymbol}
                    {(Number.isFinite(Number(tutor.hourlyRate)) && Number(tutor.hourlyRate) > 0 ? Number(tutor.hourlyRate) : 25)}
                  </span>
                  <span className="text-xs text-slate-500"> / hr</span>
                </div>

                <Link
                  href={`/book?tutor=${encodeURIComponent(tutor.id)}`}
                  className="rounded-lg bg-[#ea8a24] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#ea8a24]"
                >
                  Book Session
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
