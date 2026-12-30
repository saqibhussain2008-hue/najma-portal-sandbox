'use server';

import { createClient } from '../lib/supabase/server';

export async function getReceiptSignedUrl(receiptPath: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.storage
    .from('receipts')
    .createSignedUrl(receiptPath, 60 * 5);
  if (error || !data?.signedUrl) {
    return { ok: false, error: 'Unable to generate receipt preview link.' };
  }
  return { ok: true, url: data.signedUrl };
}
