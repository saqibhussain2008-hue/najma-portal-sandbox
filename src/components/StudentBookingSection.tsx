import { createClient } from "../lib/supabase/server";
import { SEED_TUTORS } from "../lib/seed-tutors";
import { StudentPortalWorkspace } from "./StudentPortalWorkspace";
import type { TutorProfile } from "./TutorDirectoryClient";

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
      dbTutors = data.map((row) => ({
        id: String(row.id),
        full_name: String(row.full_name ?? "Tutor"),
        subject: String(row.subject ?? "General"),
        hourly_rate: String(row.hourly_rate ?? "$30.00"),
        bio: String(row.bio ?? ""),
        avatar_url: row.avatar_url ? String(row.avatar_url) : null,
        rating: Number(row.rating ?? 4.8),
        reviews_count: Number(row.reviews_count ?? 24),
        experience_years: Number(row.experience_years ?? 5),
        languages: String(row.languages ?? "English, Urdu"),
        availability: String(row.availability ?? "Mon–Fri · 4:00 PM – 9:00 PM"),
      }));
    }
  } catch {
    // Fallback to SEED_TUTORS if DB is unreachable
  }

  // Merge DB tutors with SEED_TUTORS (deduplicated by full_name; DB takes priority)
  const seenNames = new Set(dbTutors.map((t) => t.full_name.trim().toLowerCase()));
  const mergedTutors: TutorProfile[] = [
    ...dbTutors,
    ...SEED_TUTORS.filter((t) => !seenNames.has(t.full_name.trim().toLowerCase())),
  ];

  return <StudentPortalWorkspace tutors={mergedTutors} />;
}
