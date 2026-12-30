"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../lib/supabase/server";

export async function createTutorAction(formData: FormData) {
  try {
    const full_name = String(formData.get("full_name") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const hourly_rate = String(formData.get("hourly_rate") ?? "$30.00").trim();
    const bio = String(formData.get("bio") ?? "").trim();
    const photo = formData.get("photo") as File | null;

    if (!full_name || !subject) {
      return { ok: false as const, error: "Tutor name and subject are required." };
    }

    const supabase = await createClient();
    let avatar_url: string | null = null;

    if (photo && photo.size > 0) {
      const ext = (photo.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
      const filePath = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const buffer = Buffer.from(await photo.arrayBuffer());

      const { error: uploadError } = await supabase.storage
        .from("tutor-avatars")
        .upload(filePath, buffer, {
          contentType: photo.type || "image/jpeg",
          upsert: false,
        });

      if (uploadError) {
        return { ok: false as const, error: `Photo upload failed: ${uploadError.message}` };
      }

      const { data: publicData } = supabase.storage
        .from("tutor-avatars")
        .getPublicUrl(filePath);
      avatar_url = publicData.publicUrl;
    }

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
      return { ok: false as const, error: error.message };
    }

    revalidatePath("/admin");
    revalidatePath("/student");
    revalidatePath("/tutor");

    return { ok: true as const, tutor: data };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to add tutor.";
    return { ok: false as const, error: msg };
  }
}
