"use client";
import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';
import { Avatar } from './Avatar';
import { User, fmtDuration } from './data';

type CallOverlayProps = {
  user: User;
  kind: 'audio' | 'video';
  onEnd: (seconds: number, answered: boolean) => void;
};

/**
 * Call screen UI. The "other person" answers after a short ring and the timer runs,
 * and in a video call the camera preview is real (getUserMedia). Audio/video between two
 * real users needs WebRTC plus a signalling channel, which isn't wired up here.
 */
export default function CallOverlay({ user, kind, onEnd }: CallOverlayProps) {
  const [answered, setAnswered] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [camOn, setCamOn] = useState(true);
  const [speaker, setSpeaker] = useState(false);
  const [camError, setCamError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => setAnswered(true), 2800);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!answered) return;
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [answered]);

  useEffect(() => {
    if (kind !== 'video' || !camOn) return;
    if (!navigator.mediaDevices?.getUserMedia) {
      setCamError(true);
      return;
    }
    let cancelled = false;
    let stream: MediaStream | null = null;
    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'user' }, audio: false })
      .then((s) => {
        if (cancelled) {
          s.getTracks().forEach((t) => t.stop());
          return;
        }
        stream = s;
        setCamError(false);
        if (videoRef.current) videoRef.current.srcObject = s;
      })
      .catch(() => {
        if (!cancelled) setCamError(true);
      });
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [kind, camOn]);

  const status = answered ? fmtDuration(seconds) : kind === 'video' ? 'Video calling…' : 'Calling…';
  const ctl = (on: boolean) =>
    `flex h-14 w-14 items-center justify-center rounded-full transition-all active:scale-95 ${on ? 'bg-white text-black' : 'app-glass-soft text-white hover:bg-white/15'}`;

  return (
    <div
      className="app-fade fixed inset-0 z-[60] flex flex-col items-center justify-between overflow-hidden bg-[#050505] text-white"
      role="dialog"
      aria-modal="true"
      aria-label={`${kind === 'video' ? 'Video' : 'Voice'} call with ${user.name}`}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{ background: `radial-gradient(circle at 25% 20%, ${user.colors[0]}, transparent 60%), radial-gradient(circle at 78% 80%, ${user.colors[1]}, transparent 55%), #050505` }}
      />
      <div className="absolute inset-0 bg-black/40 backdrop-blur-2xl" />

      <div className="relative z-10 pt-10 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-white/60">{kind === 'video' ? 'Video call' : 'Voice call'}</p>
      </div>

      {kind === 'video' && (
        <div className="app-glass absolute right-4 top-4 z-20 h-40 w-28 overflow-hidden rounded-2xl sm:h-48 sm:w-36">
          {camOn && !camError ? (
            <video ref={videoRef} autoPlay muted playsInline className="h-full w-full -scale-x-100 object-cover" />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-2 text-center text-xs text-white/70">
              <Icon name="videoOff" size={26} />
              {camError ? 'Camera unavailable' : 'Camera off'}
            </div>
          )}
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="relative flex items-center justify-center">
          {!answered && (
            <>
              <span className="app-ring-pulse absolute h-[150px] w-[150px] rounded-full border border-white/40" />
              <span className="app-ring-pulse absolute h-[150px] w-[150px] rounded-full border border-white/30" style={{ animationDelay: '0.9s' }} />
            </>
          )}
          <Avatar name={user.name} colors={user.colors} size={150} ring />
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-semibold">{user.name}</h2>
          <p className="mt-1 text-sm tabular-nums text-white/70" aria-live="polite">
            {status}
          </p>
        </div>
      </div>

      <div className="relative z-10 flex items-center gap-4 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:gap-6">
        <button type="button" aria-label={muted ? 'Unmute microphone' : 'Mute microphone'} aria-pressed={muted} onClick={() => setMuted((v) => !v)} className={ctl(muted)}>
          <Icon name={muted ? 'micOff' : 'mic'} size={24} />
        </button>
        {kind === 'video' && (
          <button type="button" aria-label={camOn ? 'Turn camera off' : 'Turn camera on'} aria-pressed={!camOn} onClick={() => setCamOn((v) => !v)} className={ctl(!camOn)}>
            <Icon name={camOn ? 'video' : 'videoOff'} size={24} />
          </button>
        )}
        <button type="button" aria-label="Toggle speaker" aria-pressed={speaker} onClick={() => setSpeaker((v) => !v)} className={ctl(speaker)}>
          <Icon name="speaker" size={24} />
        </button>
        <button
          type="button"
          aria-label="End call"
          onClick={() => onEnd(seconds, answered)}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-[#f62681] text-white shadow-[0_0_30px_rgba(246,38,129,0.6)] transition-all hover:brightness-110 active:scale-95"
        >
          <span className="inline-flex rotate-[135deg]">
            <Icon name="phone" size={28} />
          </span>
        </button>
      </div>
    </div>
  );
}
