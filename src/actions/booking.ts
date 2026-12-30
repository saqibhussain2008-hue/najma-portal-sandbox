'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '../lib/supabase/server';

export type CreateBookingInput = {
  tutorId: string;
  slotStartUtc: string;
  currency: 'PKR' | 'AED' | 'USD' | 'EUR';
  amount: number;
  paymentRef: string;
  receiptBase64?: string;
  receiptFileName?: string;
  receiptMimeType?: string;
};

export async function createBooking(input: CreateBookingInput) {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { ok: false, error: 'Please sign in before submitting a booking.' };
  }

  let receiptPath: string | null = null;
  if (input.receiptBase64 && input.receiptFileName && input.receiptMimeType) {
    const cleanName = input.receiptFileName.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storagePath = `${user.id}/${Date.now()}-${cleanName}`;
    const buffer = Buffer.from(input.receiptBase64, 'base64');
    const { error: uploadError } = await supabase.storage
      .from('receipts')
      .upload(storagePath, buffer, { contentType: input.receiptMimeType, upsert: false });
    if (uploadError) return { ok: false, error: 'Receipt upload failed.' };
    receiptPath = storagePath;
  }

  const { data, error } = await supabase
    .from('bookings')
    .insert({
      student_id: user.id,
      tutor_id: input.tutorId,
      slot_start_utc: input.slotStartUtc,
      currency: input.currency,
      amount: input.amount,
      payment_ref: input.paymentRef.trim(),
      receipt_path: receiptPath,
      status: 'PENDING_VERIFICATION',
    })
    .select('id, status')
    .single();

  if (error) {
    if (error.code === '23505') return { ok: false, error: 'This slot was just taken.' };
    return { ok: false, error: 'Could not create booking.' };
  }

  revalidatePath('/bookings');
  revalidatePath('/admin/queue');
  return { ok: true, booking: data };
}
