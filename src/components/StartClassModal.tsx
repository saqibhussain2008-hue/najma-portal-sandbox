"use client";

import { useState } from "react";
import { Video, X, ExternalLink, Mic, Camera } from "lucide-react";

type StartClassModalProps = {
  bookingCode: string;
  studentName: string;
  tutorName: string;
  subject: string;
};

export function StartClassModal({
  bookingCode,
  studentName,
  tutorName,
  subject,
}: StartClassModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 active:scale-95"
      >
        <Video className="h-3.5 w-3.5" /> Start Class
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-xs font-semibold text-indigo-600">{bookingCode}</p>
                <h3 className="mt-0.5 text-lg font-bold text-slate-900">
                  Live Classroom Preview
                </h3>
                <p className="text-xs text-slate-500">
                  {subject} · {studentName} with {tutorName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 flex h-44 flex-col items-center justify-center rounded-xl bg-slate-900 text-slate-200">
              <Video className="h-10 w-10 text-indigo-400" />
              <p className="mt-2 text-sm font-medium">Room Ready for Session</p>
              <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Mic className="h-3.5 w-3.5 text-emerald-400" /> Audio Ready
                </span>
                <span className="inline-flex items-center gap-1">
                  <Camera className="h-3.5 w-3.5 text-emerald-400" /> Video Ready
                </span>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <a
                href={`https://meet.jit.si/najma-portal-${encodeURIComponent(bookingCode)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700 active:scale-95"
              >
                Launch Video Room <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
