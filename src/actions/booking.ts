"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../lib/supabase/server";

export type CreateBookingInput = {
  student_name: string;
  tutor_name: string;
  subject: string;
  session_date: string;
  session_time: string;
  amount?: string;
  receipt_name?: string;
};

export async function createBooking(input: CreateBookingInput) {
  const supabase = await createClient();
  const code = `BK-${Math.floor(1000 + Math.random() * 9000)}`;

  const { data, error } = await supabase
    .from("bookings")
    .insert({
      booking_code: code,
      student_name: input.student_name.trim(),
      tutor_name: input.tutor_name.trim(),
      subject: input.subject.trim(),
      session_date: input.session_date.trim(),
      session_time: input.session_time.trim(),
      amount: input.amount ?? "$30.00",
      receipt_name: input.receipt_name ?? "uploaded_receipt.png",
      status: "Pending Verification",
    })
    .select()
    .single();

  if (error) {
    return { ok: false as const, error: error.message };
  }

  revalidatePath("/student");
  revalidatePath("/tutor");
  revalidatePath("/admin");

  return { ok: true as const, booking: data };
}

export async function createBookingFromForm(formData: FormData) {
  const student_name = String(formData.get("student_name") ?? "");
  const tutor_name = String(formData.get("tutor_name") ?? "");
  const subject = String(formData.get("subject") ?? "");
  const session_date = String(formData.get("session_date") ?? "");
  const session_time = String(formData.get("session_time") ?? "");
  const amount = String(formData.get("amount") ?? "$30.00");
  const receipt_name = String(formData.get("receipt_name") ?? "uploaded_receipt.png");

  if (!student_name || !tutor_name || !subject || !session_date || !session_time) {
    return { ok: false as const, error: "All booking fields are required." };
  }

  return createBooking({
    student_name,
    tutor_name,
    subject,
    session_date,
    session_time,
    amount,
    receipt_name,
  });
}
