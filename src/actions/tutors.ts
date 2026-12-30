"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../lib/supabase/server";

export async function createTutorAction(formData: FormData) {
  try {
    const full_name = String(formData.get("full_name") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const hourly_rate = String(formData.get("hourly_rate") ?? "$30.00").trim();
    const bio = String(formData.get("bio") ?? "").trim();
    const rawAvatar = String(formData.get("avatar_url") ?? "").trim();
    const avatar_url = rawAvatar.length > 0 ? rawAvatar : null;

    if (!full_name || !subject) {
      return {
        ok: false as const,
        error: "Tutor name and subject are required.",
      };
    }

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("tutors")
      .insert({
        full_name,
        subject,
        hourly_rate: hourly_rate || "$30.00",
        bio,
        avatar_url,
      })
      .select()
      .single();

    if (error) {
      return {
        ok: false as const,
        error: error.message,
      };
    }

    revalidatePath("/admin");
    revalidatePath("/student");
    revalidatePath("/tutor");

    return {
      ok: true as const,
      tutor: data,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to add tutor.";
    return {
      ok: false as const,
      error: message,
    };
  }
}
