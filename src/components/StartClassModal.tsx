"use client";

import { useEffect, useState } from "react";
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  X,
  Copy,
  Check,
  MonitorUp,
  PhoneOff,
} from "lucide-react";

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
  const [inCall, setInCall] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [sharing, setSharing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const roomCode = `najma-${bookingCode.toLowerCase()}`;
  const externalRoomUrl =
    process.env.NEXT_PUBLIC_CLASSROOM_URL?.trim() ||
    `https://meet.jit.si/najma-portal-${encodeURIComponent(bookingCode)}`;

  useEffect(() => {
    if (!inCall) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [inCall]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`${roomCode} — ${externalRoomUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors in sandboxed frames
    }
  }

  function handleClose() {
    setInCall(false);
    setSharing(false);
    setSeconds(0);
    setOpen(false);
  }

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
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-indigo-600">
                    {bookingCode}
                  </span>
                  {inCall ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Live · {mins}:{secs}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-1 text-lg font-bold text-slate-900">
                  Najma Live Classroom
                </h3>
                <p className="text-xs text-slate-500">
                  {subject} · {studentName} with {tutorName}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 flex h-52 flex-col items-center justify-center rounded-xl bg-slate-950 p-4 text-center text-slate-200">
              {camOn ? (
                <Video className="h-10 w-10 text-indigo-400" />
              ) : (
                <VideoOff className="h-10 w-10 text-slate-500" />
              )}
              <p className="mt-2 text-sm font-semibold">
                {inCall
                  ? sharing
                    ? "Screen Sharing Active (Sandbox Room)"
                    : "Session Connected (Sandbox Room)"
                  : "Ready to Join Session"}
              </p>
              <p className="mt-1 font-mono text-[11px] text-slate-400">{roomCode}</p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setMicOn((v) => !v)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
                    micOn
                      ? "bg-slate-800 text-emerald-300 hover:bg-slate-700"
                      : "bg-red-950 text-red-300 hover:bg-red-900"
                  }`}
                >
                  {micOn ? <Mic className="h-3.5 w-3.5" /> : <MicOff className="h-3.5 w-3.5" />}
                  {micOn ? "Mic On" : "Muted"}
                </button>

                <button
                  type="button"
                  onClick={() => setCamOn((v) => !v)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
                    camOn
                      ? "bg-slate-800 text-emerald-300 hover:bg-slate-700"
                      : "bg-red-950 text-red-300 hover:bg-red-900"
                  }`}
                >
                  {camOn ? <Video className="h-3.5 w-3.5" /> : <VideoOff className="h-3.5 w-3.5" />}
                  {camOn ? "Camera On" : "Camera Off"}
                </button>

                <button
                  type="button"
                  onClick={() => setSharing((v) => !v)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
                    sharing
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-800 text-slate-200 hover:bg-slate-700"
                  }`}
                >
                  <MonitorUp className="h-3.5 w-3.5" />
                  {sharing ? "Sharing" : "Share Screen"}
                </button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied Link" : "Copy Room Info"}
              </button>

              <div className="flex items-center gap-2">
                {!inCall ? (
                  <button
                    type="button"
                    onClick={() => setInCall(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700 active:scale-95"
                  >
                    Join Classroom
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleClose}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700 active:scale-95"
                  >
                    <PhoneOff className="h-3.5 w-3.5" /> End Class
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
