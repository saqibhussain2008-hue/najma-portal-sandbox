import { createClient } from "../lib/supabase/server";
import { SEED_TUTORS } from "../lib/seed-tutors";
import { StudentPortalWorkspace } from "./StudentPortalWorkspace";
import type { TutorProfile } from "./TutorDirectoryClient";

export type TutorOption = {
  id: string;
  full_name: string;
  subject: string;
  hourly_rate: string;
};

function formatHourlyRate(raw: unknown): string {
  const str = String(raw ?? "$30.00").trim();
  if (!str) return "$30.00";
  if (str.startsWith("$") || /[a-zA-Z]/.test(str)) return str;
  const num = Number(str);
  return Number.isFinite(num) ? `$${num.toFixed(2)}` : `$${str}`;
}

export async function StudentBookingSection() {
  let dbTutors: TutorProfile[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("tutors")
      .select(
        "id, full_name, subject, hourly_rate, bio, avatar_url, rating, reviews_count, experience_years, languages, availability"
      )
      .order("full_name", { ascending: true });

    if (data) {
      const seedAvatarMap = new Map(
        SEED_TUTORS.map((t) => [t.full_name.trim().toLowerCase(), t.avatar_url])
      );

      dbTutors = data.map((row) => {
        const name = String(row.full_name ?? "Tutor");
        const dbAvatar = row.avatar_url ? String(row.avatar_url) : "";
        const isBlockedUrl = dbAvatar.includes("dicebear.com");
        const fallbackAvatar = seedAvatarMap.get(name.trim().toLowerCase()) ?? null;

        return {
          id: String(row.id),
          full_name: name,
          subject: String(row.subject ?? "General"),
          hourly_rate: formatHourlyRate(row.hourly_rate),
          bio: String(row.bio ?? ""),
          avatar_url: dbAvatar && !isBlockedUrl ? dbAvatar : fallbackAvatar,
          rating: Number(row.rating ?? 0),
          reviews_count: Number(row.reviews_count ?? 0),
          experience_years: Number(row.experience_years ?? 0),
          languages: String(row.languages ?? "English, Urdu"),
          availability: String(row.availability ?? "Mon–Fri · 4:00 PM – 9:00 PM"),
        };
      });
    }
  } catch {
    // Fallback below
  }

  const seenNames = new Set(dbTutors.map((t) => t.full_name.trim().toLowerCase()));
  const mergedTutors: TutorProfile[] = [
    ...dbTutors,
    ...SEED_TUTORS.filter((t) => !seenNames.has(t.full_name.trim().toLowerCase())),
  ];

  return <StudentPortalWorkspace tutors={mergedTutors} />;
}
