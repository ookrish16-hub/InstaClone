"use client";
import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';
import { Avatar, Verified } from './Avatar';
import { REELS, REEL_COMMENTS, Comment, Reel, formatCount, getUser } from './data';

type ReelsProps = {
  following: Set<string>;
  onToggleFollow: (id: string) => void;
  onOpenProfile: (id: string) => void;
};

export default function Reels({ following, onToggleFollow, onOpenProfile }: ReelsProps) {
  const [sheetFor, setSheetFor] = useState<string | null>(null);
  const [extra, setExtra] = useState<Record<string, Comment[]>>({});
  const [draft, setDraft] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const flash = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 1800);
  };

  const share = (id: string) => {
    const url = typeof window !== 'undefined' ? `${window.location.origin}/reel/${id}` : '';
    try {
      navigator.clipboard?.writeText(url);
    } catch {
      /* clipboard may be unavailable; the toast is still fine */
    }
    flash('Link copied');
  };

  const addComment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clean = draft.trim();
    if (!clean || !sheetFor) return;
    setExtra((x) => ({ ...x, [sheetFor]: [...(x[sheetFor] ?? []), { user: 'you', text: clean }] }));
    setDraft('');
  };

  const sheetComments = sheetFor ? [...(extra[sheetFor] ?? []).slice().reverse(), ...REEL_COMMENTS] : [];

  return (
    <div className="flex h-full items-center justify-center md:p-4">
      <div className="app-glass relative h-full w-full max-w-[430px] overflow-hidden md:rounded-3xl">
        <div className="app-noscroll h-full snap-y snap-mandatory overflow-y-scroll">
          {REELS.map((r) => (
            <ReelItem
              key={r.id}
              reel={r}
              following={following.has(r.userId)}
              onToggleFollow={() => onToggleFollow(r.userId)}
              onOpenProfile={() => onOpenProfile(r.userId)}
              onComments={() => setSheetFor(r.id)}
              onShare={() => share(r.id)}
            />
          ))}
        </div>

        {toast && (
          <div className="app-fade-up pointer-events-none absolute left-1/2 top-5 z-30 -translate-x-1/2 rounded-full bg-black/75 px-4 py-2 text-sm backdrop-blur-md">
            {toast}
          </div>
        )}

        {sheetFor && (
          <div className="app-fade absolute inset-0 z-20 flex items-end bg-black/40" onClick={() => setSheetFor(null)}>
            <div className="app-glass app-fade-up flex max-h-[68%] w-full flex-col rounded-t-3xl" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between px-5 pb-2 pt-4">
                <h3 className="text-sm font-semibold">Comments</h3>
                <button type="button" onClick={() => setSheetFor(null)} aria-label="Close comments" className="text-[#a0a0a0] hover:text-white">
                  <Icon name="x" size={20} />
                </button>
              </div>
              <div className="app-noscroll flex-1 overflow-y-auto px-5 pb-2">
                {sheetComments.map((c, i) => (
                  <div key={`${c.user}-${i}`} className="flex items-start gap-3 py-2">
                    <Avatar name={c.user} colors={['#2a52be', '#f62681']} size={30} />
                    <p className="text-sm">
                      <span className="mr-1.5 font-semibold">{c.user}</span>
                      <span className="text-white/85">{c.text}</span>
                    </p>
                  </div>
                ))}
              </div>
              <form onSubmit={addComment} className="flex items-center gap-2 border-t border-white/10 px-4 py-3">
                <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Add a comment…" className="app-input h-10 flex-1 rounded-full px-4 text-sm" />
                <button type="submit" disabled={!draft.trim()} className="text-sm font-semibold text-[#f62681] disabled:opacity-30">
                  Post
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

type ReelItemProps = {
  reel: Reel;
  following: boolean;
  onToggleFollow: () => void;
  onOpenProfile: () => void;
  onComments: () => void;
  onShare: () => void;
};

function ReelItem({ reel, following, onToggleFollow, onOpenProfile, onComments, onShare }: ReelItemProps) {
  const user = getUser(reel.userId);
  const [liked, setLiked] = useState(false);
  const [paused, setPaused] = useState(false);
  const [pop, setPop] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (paused) v.pause();
    else v.play().catch(() => {});
  }, [paused]);

  const doubleTap = () => {
    setLiked(true);
    setPop(true);
    window.setTimeout(() => setPop(false), 850);
  };

  const [c1, c2, c3] = reel.colors;

  return (
    <section
      className="app-reel-bg relative h-full w-full shrink-0 snap-start snap-always cursor-pointer overflow-hidden"
      data-paused={paused}
      style={{ backgroundImage: `linear-gradient(160deg, ${c1}, ${c2} 55%, ${c3})` }}
      onClick={() => setPaused((p) => !p)}
      onDoubleClick={doubleTap}
    >
      {reel.video ? (
        <video ref={videoRef} src={reel.video} className="absolute inset-0 h-full w-full object-cover" autoPlay loop muted playsInline />
      ) : (
        <>
          <div className="app-blob absolute -left-10 top-[12%] h-64 w-64 rounded-full opacity-60 blur-3xl" data-paused={paused} style={{ background: c3 }} />
          <div className="app-blob absolute -right-16 bottom-[22%] h-72 w-72 rounded-full opacity-50 blur-3xl" data-paused={paused} style={{ background: c2, animationDelay: '-3s' }} />
          <div className="absolute inset-0 flex items-center justify-center text-white/20">
            <Icon name="music" size={140} strokeWidth={1} />
          </div>
        </>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/80 to-transparent" />

      {paused && (
        <div className="app-fade pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md">
            <Icon name="play" size={34} filled strokeWidth={0} />
          </span>
        </div>
      )}

      {pop && (
        <span className="app-heart-pop pointer-events-none absolute left-1/2 top-1/2 z-10 -ml-12 -mt-12 text-white drop-shadow-[0_0_30px_rgba(246,38,129,0.9)]">
          <Icon name="heart" size={96} filled strokeWidth={0} />
        </span>
      )}

      {/* Actions */}
      <div className="absolute bottom-6 right-3 z-20 flex flex-col items-center gap-5" onClick={(e) => e.stopPropagation()} onDoubleClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Like" onClick={() => setLiked((v) => !v)} className="flex flex-col items-center gap-1">
          <span className={`transition-transform active:scale-90 ${liked ? 'text-[#f62681]' : 'text-white'}`}>
            <Icon name="heart" size={30} filled={liked} />
          </span>
          <span className="text-xs font-medium">{formatCount(reel.likes + (liked ? 1 : 0))}</span>
        </button>
        <button type="button" aria-label="Comments" onClick={onComments} className="flex flex-col items-center gap-1">
          <Icon name="comment" size={30} />
          <span className="text-xs font-medium">{formatCount(reel.comments)}</span>
        </button>
        <button type="button" aria-label="Share" onClick={onShare} className="flex flex-col items-center gap-1">
          <Icon name="share" size={30} />
          <span className="text-xs font-medium">{formatCount(reel.shares)}</span>
        </button>
        <button type="button" aria-label="More" className="text-white">
          <Icon name="more" size={28} />
        </button>
      </div>

      {/* Info */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-4 pb-6 pr-20" onClick={(e) => e.stopPropagation()} onDoubleClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center gap-3">
          <button type="button" onClick={onOpenProfile} className="flex items-center gap-2.5">
            <Avatar name={user.name} colors={user.colors} size={36} ring />
            <span className="flex items-center gap-1 text-sm font-semibold">
              {user.username}
              {user.verified && <Verified size={13} />}
            </span>
          </button>
          <button
            type="button"
            onClick={onToggleFollow}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition-all ${following ? 'border border-white/40 text-white' : 'app-gradient app-glow text-white'}`}
          >
            {following ? 'Following' : 'Follow'}
          </button>
        </div>
        <p className="mb-2 text-sm leading-snug">{reel.caption}</p>
        <p className="flex items-center gap-2 text-xs text-white/80">
          <Icon name="music" size={14} />
          <span className="truncate">{reel.music}</span>
        </p>
      </div>
    </section>
  );
}
