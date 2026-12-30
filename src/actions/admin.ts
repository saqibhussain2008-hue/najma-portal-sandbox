"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../lib/supabase/server";

export async function reviewBooking(
  bookingId: string,
  decision: "Confirmed" | "Rejected"
) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("bookings")
    .update({ status: decision })
    .eq("id", bookingId);

  if (error) {
    return { ok: false as const, error: error.message };
  }

  revalidatePath("/admin");
  revalidatePath("/student");
  revalidatePath("/tutor");

  return { ok: true as const };
}
