import { Suspense } from "react";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { TutorDirectory } from "../../src/components/TutorDirectory";
import { BRAND_CONFIG } from "../../src/lib/brand-config";
import type { TutorRecord } from "../../src/types/tutor";

const SEED_TUTORS: TutorRecord[] = [
  {
    id: "seed-1",
    name: "Ahsan Malik",
    subject: "O/A Levels Mathematics",
    bio: "CAIE examiner-style past paper coaching for Additional Math, P1, P3, and Mechanics with weekly progress notes.",
    hourlyRate: 25,
    currencySymbol: BRAND_CONFIG.currencySymbol,
    rating: 4.9,
    experienceYears: 7,
    source: "demo",
  },
  {
    id: "seed-2",
    name: "Sana Tariq",
    subject: "IB & A-Level Physics",
    bio: "Structured concept clarity for IB HL/SL and A-Level Physics students targeting A/A* and 6–7 exam outcomes.",
    hourlyRate: 30,
    currencySymbol: BRAND_CONFIG.currencySymbol,
    rating: 4.8,
    experienceYears: 6,
    source: "demo",
  },
  {
    id: "seed-3",
    name: "Bilal Ahmed",
    subject: "IELTS Academic & General",
    bio: "Focused speaking mock interviews, Writing Task 1 & 2 band-score reviews, and 4-week intensive exam prep.",
    hourlyRate: 22,
    currencySymbol: BRAND_CONFIG.currencySymbol,
    rating: 4.9,
    experienceYears: 5,
    source: "demo",
  },
];

async function getLiveTutors(): Promise<TutorRecord[]> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return [];
  }

  const cookieStore = await cookies();
  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll() {
        // Server Component read-only context
      },
    },
  });

  const { data, error } = await supabase
    .from("tutors")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) {
    return [];
  }

  return data.map((row: Record<string, unknown>) => ({
    id: String(row.id ?? ""),
    name: String(row.name ?? row.full_name ?? "Unnamed Tutor"),
    subject: String(row.subject ?? "O/A Levels & IB"),
    bio: String(
      row.bio ?? "Experienced online tutor available for 1-on-1 live sessions."
    ),
    hourlyRate: Number(row.hourly_rate ?? row.rate ?? 25),
    currencySymbol: BRAND_CONFIG.currencySymbol,
    avatarUrl: row.avatar_url ? String(row.avatar_url) : null,
    rating: row.rating ? Number(row.rating) : 4.9,
    experienceYears: row.experience_years
      ? Number(row.experience_years)
      : undefined,
    source: "live" as const,
  }));
}

async function StudentDirectoryLoader() {
  const liveTutors = await getLiveTutors();
  const tutors = BRAND_CONFIG.showDemoSeedTutors
    ? [...liveTutors, ...SEED_TUTORS]
    : liveTutors;

  return <TutorDirectory tutors={tutors} brandName={BRAND_CONFIG.name} />;
}

export default function StudentDirectoryPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 py-16 text-center text-sm text-slate-500">
            Loading tutors...
          </div>
        }
      >
        <StudentDirectoryLoader />
      </Suspense>
    </main>
  );
}
