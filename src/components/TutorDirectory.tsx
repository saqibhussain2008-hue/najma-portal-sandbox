import { createClient } from "../lib/supabase/server";

export type TutorProfile = {
  id: string;
  full_name: string;
  subject: string;
  hourly_rate: string;
  bio: string;
  avatar_url: string | null;
};

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export async function TutorDirectory({ title = "Available Tutors" }: { title?: string }) {
  let tutors: TutorProfile[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("tutors")
      .select("id, full_name, subject, hourly_rate, bio, avatar_url")
      .order("created_at", { ascending: false });

    if (data) {
      tutors = data.map((row) => ({
        id: String(row.id),
        full_name: String(row.full_name ?? "Tutor"),
        subject: String(row.subject ?? "General"),
        hourly_rate: String(row.hourly_rate ?? "$30.00"),
        bio: String(row.bio ?? ""),
        avatar_url: row.avatar_url ? String(row.avatar_url) : null,
      }));
    }
  } catch {
    // Graceful empty fallback if DB fetch fails
  }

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
            <div
              key={tutor.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-3">
                {tutor.avatar_url ? (
                  <img
                    src={tutor.avatar_url}
                    alt={tutor.full_name}
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-slate-100"
                  />
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                    {getInitials(tutor.full_name) || "T"}
                  </div>
                )}

                <div className="min-w-0">
                  <h3 className="truncate font-bold text-slate-900">{tutor.full_name}</h3>
                  <p className="truncate text-xs font-medium text-indigo-600">{tutor.subject}</p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-500">
                    {tutor.hourly_rate} / hr
                  </p>
                </div>
              </div>

              {tutor.bio ? (
                <p className="mt-3 line-clamp-2 text-xs text-slate-600">{tutor.bio}</p>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
