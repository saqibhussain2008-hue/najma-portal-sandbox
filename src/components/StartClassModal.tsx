"use client";

import { useEffect, useRef, useState } from "react";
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
  ExternalLink,
} from "lucide-react";

type StartClassModalProps = {
  bookingCode: string;
  studentName: string;
  tutorName: string;
  subject: string;
};

type TokenSession = {
  provider: "daily" | "sandbox";
  roomName: string;
  roomUrl: string | null;
  token?: string;
};

export function StartClassModal({
  bookingCode,
  studentName,
  tutorName,
  subject,
}: StartClassModalProps) {
  const [open, setOpen] = useState(false);
  const [loadingToken, setLoadingToken] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [session, setSession] = useState<TokenSession | null>(null);

  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);
  const screenStreamRef = useRef<MediaStream | null>(null);

  const inCall = Boolean(session);

  useEffect(() => {
    if (!inCall) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [inCall]);

  useEffect(() => {
    const activeStream = screenStreamRef.current ?? cameraStreamRef.current;
    if (videoRef.current) {
      videoRef.current.srcObject = activeStream ?? null;
    }
  }, [camOn, sharing, inCall]);

  useEffect(() => {
    return () => {
      stopAllMedia();
    };
  }, []);

  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  function stopStream(streamRef: React.MutableRefObject<MediaStream | null>) {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }

  function stopAllMedia() {
    stopStream(screenStreamRef);
    stopStream(cameraStreamRef);
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCamOn(false);
    setSharing(false);
  }

  async function enableCameraAndMic(wantCam: boolean, wantMic: boolean) {
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Camera/Mic API is not available in this browser context (HTTPS required).");
      return false;
    }

    try {
      stopStream(cameraStreamRef);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: wantCam ? { width: 1280, height: 720 } : false,
        audio: wantMic,
      });
      cameraStreamRef.current = stream;
      stream.getAudioTracks().forEach((t) => {
        t.enabled = wantMic;
      });
      if (videoRef.current && !screenStreamRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCamOn(wantCam);
      setMicOn(wantMic);
      return true;
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Permission denied or no camera/microphone detected.";
      setError(`Media error: ${msg}`);
      setCamOn(false);
      return false;
    }
  }

  async function handleToggleMic() {
    const nextMic = !micOn;
    setMicOn(nextMic);

    const camAudio = cameraStreamRef.current?.getAudioTracks() ?? [];
    if (camAudio.length > 0) {
      camAudio.forEach((t) => {
        t.enabled = nextMic;
      });
      return;
    }

    if (nextMic && navigator.mediaDevices?.getUserMedia) {
      try {
        const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        cameraStreamRef.current = audioStream;
      } catch {
        setMicOn(false);
        setError("Microphone permission denied.");
      }
    }
  }

  async function handleToggleCamera() {
    if (camOn) {
      cameraStreamRef.current?.getVideoTracks().forEach((t) => t.stop());
      if (!screenStreamRef.current && videoRef.current) {
        videoRef.current.srcObject = null;
      }
      setCamOn(false);
      return;
    }
    await enableCameraAndMic(true, micOn);
  }

  async function handleToggleScreenShare() {
    setError(null);
    if (sharing) {
      stopStream(screenStreamRef);
      setSharing(false);
      if (videoRef.current) {
        videoRef.current.srcObject = camOn ? cameraStreamRef.current : null;
      }
      return;
    }

    if (!navigator.mediaDevices?.getDisplayMedia) {
      setError("Screen sharing is not supported in this browser/iframe.");
      return;
    }

    try {
      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: false,
      });
      screenStreamRef.current = displayStream;
      setSharing(true);

      if (videoRef.current) {
        videoRef.current.srcObject = displayStream;
      }

      const [videoTrack] = displayStream.getVideoTracks();
      if (videoTrack) {
        videoTrack.onended = () => {
          stopStream(screenStreamRef);
          setSharing(false);
          if (videoRef.current) {
            videoRef.current.srcObject = camOn ? cameraStreamRef.current : null;
          }
        };
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Screen share cancelled or blocked.";
      setError(`Screen share error: ${msg}`);
    }
  }

  async function handleJoinClassroom() {
    setLoadingToken(true);
    setError(null);
    try {
      const res = await fetch("/api/classroom/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingCode,
          role: "tutor",
          participantName: tutorName,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not initialize classroom token.");
        return;
      }
      setSession({
        provider: data.provider,
        roomName: data.roomName,
        roomUrl: data.roomUrl,
        token: data.token,
      });
      setSeconds(0);

      if (!data.roomUrl) {
        await enableCameraAndMic(true, micOn);
      }
    } catch {
      setError("Network error while requesting classroom token.");
    } finally {
      setLoadingToken(false);
    }
  }

  async function handleCopy() {
    const text = session?.roomUrl || `Room: najma-${bookingCode.toLowerCase()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors in sandboxed frames
    }
  }

  function handleClose() {
    stopAllMedia();
    setSession(null);
    setError(null);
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
          <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-xl">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-indigo-600">
                    {bookingCode}
                  </span>
                  {inCall ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {session?.provider?.toUpperCase()} · {mins}:{secs}
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-1 text-lg font-bold text-slate-900">Najma Live Classroom</h3>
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

            {error ? (
              <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </div>
            ) : null}

            <div className="mt-5 overflow-hidden rounded-xl bg-slate-950 text-slate-200">
              {session?.roomUrl ? (
                <iframe
                  src={session.roomUrl}
                  allow="camera; microphone; fullscreen; display-capture"
                  className="h-72 w-full border-0"
                  title={`Classroom ${bookingCode}`}
                />
              ) : (
                <div className="relative flex h-64 flex-col items-center justify-center p-4 text-center">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className={`h-full w-full rounded-lg object-cover ${
                      camOn || sharing ? "block" : "hidden"
                    }`}
                  />

                  {!camOn && !sharing ? (
                    <div className="flex flex-col items-center">
                      <VideoOff className="h-10 w-10 text-slate-500" />
                      <p className="mt-2 text-sm font-semibold">
                        {inCall ? "Camera Off (Audio/Room Active)" : "Ready to Join Session"}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-slate-400">
                        {session?.roomName ?? `najma-${bookingCode.toLowerCase()}`}
                      </p>
                    </div>
                  ) : null}

                  <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 flex-wrap items-center justify-center gap-2 rounded-xl bg-slate-900/90 px-3 py-2 backdrop-blur-sm">
                    <button
                      type="button"
                      onClick={handleToggleMic}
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
                      onClick={handleToggleCamera}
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
                      onClick={handleToggleScreenShare}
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
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied ? "Copied" : "Copy Room"}
                </button>

                {session?.roomUrl ? (
                  <a
                    href={session.roomUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Open Tab <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </div>

              {!inCall ? (
                <button
                  type="button"
                  disabled={loadingToken}
                  onClick={handleJoinClassroom}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700 active:scale-95 disabled:opacity-60"
                >
                  {loadingToken ? "Generating Token..." : "Join Classroom"}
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
      ) : null}
    </>
  );
}
