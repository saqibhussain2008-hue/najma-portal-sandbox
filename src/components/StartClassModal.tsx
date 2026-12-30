"use client";

import { useState } from "react";
import { Video, X } from "lucide-react";

export function StartClassModal({
  bookingCode,
  studentName,
  subject,
}: {
  bookingCode: string;
  studentName: string;
  subject: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700"
      >
        <Video className="h-3.5 w-3.5" /> Start Class
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 text-left shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-bold text-slate-900">Classroom Preview · {bookingCode}</h3>
                <p className="text-xs text-slate-500">{studentName} — {subject}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 flex h-44 items-center justify-center rounded-xl bg-slate-900 text-xs text-slate-300">
              Demo Room Ready (WebRTC / Zoom not wired yet)
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
