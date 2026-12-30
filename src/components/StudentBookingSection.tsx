import { createClient } from "../lib/supabase/server";
import { StudentBookingForm } from "./StudentBookingForm";

export type TutorOption = {
  id: string;
  full_name: string;
  subject: string;
  hourly_rate: string;
};

export async function StudentBookingSection() {
  let tutors: TutorOption[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("tutors")
      .select("id, full_name, subject, hourly_rate")
      .order("full_name", { ascending: true });

    if (data) {
      tutors = data.map((row) => ({
        id: String(row.id),
        full_name: String(row.full_name ?? "Tutor"),
        subject: String(row.subject ?? "General"),
        hourly_rate: String(row.hourly_rate ?? "$30.00"),
      }));
    }
  } catch {
    // Fallback below if DB is unreachable
  }

  return <StudentBookingForm tutors={tutors} />;
}
