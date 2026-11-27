"use client";
import React, { useEffect, useState } from 'react';
import { Icon } from './Icons';
import { Avatar, Verified } from './Avatar';
import { ME, POSTS, USERS, Post, User, formatCount, getUser } from './data';

type FeedProps = {
  following: Set<string>;
  onToggleFollow: (id: string) => void;
  onOpenProfile: (id: string) => void;
};

const STORY_USERS = USERS.slice(0, 7);

export default function Feed({ following, onToggleFollow, onOpenProfile }: FeedProps) {
  const [story, setStory] = useState<User | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());

  const closeStory = () => {
    if (story) setSeen((s) => new Set(s).add(story.id));
    setStory(null);
  };

  const nextStory = () => {
    if (!story) return;
    setSeen((s) => new Set(s).add(story.id));
    const i = STORY_USERS.findIndex((u) => u.id === story.id);
    setStory(i >= 0 ? STORY_USERS[i + 1] ?? null : null);
  };

  const suggestions = USERS.filter((u) => !following.has(u.id)).slice(0, 5);

  return (
    <div className="mx-auto flex w-full max-w-[960px] gap-10 px-3 py-4 md:px-6 md:py-8">
      <div className="w-full min-w-0 max-w-[540px] flex-1 mx-auto lg:mx-0">
        {/* Stories */}
        <div className="app-glass app-noscroll mb-5 flex gap-4 overflow-x-auto rounded-2xl px-4 py-4">
          <button type="button" onClick={() => setStory(ME)} className="flex w-[68px] shrink-0 flex-col items-center gap-1.5">
            <div className="relative">
              <Avatar name={ME.name} colors={ME.colors} size={58} ring dimRing={seen.has('me')} />
              <span className="app-gradient absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#0a0a0a] text-white">
                <Icon name="plus" size={12} strokeWidth={3} />
              </span>
            </div>
            <span className="w-full truncate text-center text-xs text-[#a0a0a0]">Your story</span>
          </button>
          {STORY_USERS.map((u) => (
            <button key={u.id} type="button" onClick={() => setStory(u)} className="flex w-[68px] shrink-0 flex-col items-center gap-1.5">
              <Avatar name={u.name} colors={u.colors} size={58} ring dimRing={seen.has(u.id)} />
              <span className={`w-full truncate text-center text-xs ${seen.has(u.id) ? 'text-[#a0a0a0]' : 'text-white'}`}>{u.username}</span>
            </button>
          ))}
        </div>

        {/* Posts */}
        <div className="flex flex-col gap-6 pb-6">
          {POSTS.map((p) => (
            <PostCard key={p.id} post={p} onOpenProfile={onOpenProfile} />
          ))}
          <p className="py-4 text-center text-sm text-[#a0a0a0]">You&apos;re all caught up ✨</p>
        </div>
      </div>

      {/* Right rail */}
      <aside className="hidden w-[300px] shrink-0 lg:block">
        <div className="sticky top-8">
          <button type="button" onClick={() => onOpenProfile('me')} className="mb-6 flex w-full items-center gap-3 text-left">
            <Avatar name={ME.name} colors={ME.colors} size={52} />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{ME.username}</p>
              <p className="truncate text-sm text-[#a0a0a0]">{ME.name}</p>
            </div>
          </button>
          <p className="mb-3 text-sm font-semibold text-[#a0a0a0]">Suggested for you</p>
          <div className="flex flex-col gap-3">
            {suggestions.map((u) => (
              <div key={u.id} className="flex items-center gap-3">
                <button type="button" onClick={() => onOpenProfile(u.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                  <Avatar name={u.name} colors={u.colors} size={40} />
                  <div className="min-w-0">
                    <p className="flex items-center gap-1 truncate text-sm font-semibold">
                      {u.username}
                      {u.verified && <Verified size={13} />}
                    </p>
                    <p className="truncate text-xs text-[#a0a0a0]">{formatCount(u.followers)} followers</p>
                  </div>
                </button>
                <button type="button" onClick={() => onToggleFollow(u.id)} className="text-xs font-semibold text-[#f62681] transition-colors hover:text-[#ff529c]">
                  Follow
                </button>
              </div>
            ))}
            {suggestions.length === 0 && <p className="text-sm text-[#a0a0a0]">You follow everyone here 🎉</p>}
          </div>
          <p className="mt-8 text-xs text-white/30">© 2026 Instagram clone</p>
        </div>
      </aside>

      {story && <StoryViewer key={story.id} user={story} onClose={closeStory} onNext={nextStory} />}
    </div>
  );
}

/* ---------------------------------- Post ---------------------------------- */

function PostCard({ post, onOpenProfile }: { post: Post; onOpenProfile: (id: string) => void }) {
  const user = getUser(post.userId);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [pop, setPop] = useState(false);
  const [comments, setComments] = useState(post.comments);
  const [showAll, setShowAll] = useState(false);
  const [text, setText] = useState('');

  const like = () => {
    setLiked(true);
    setPop(true);
    window.setTimeout(() => setPop(false), 850);
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    setComments((c) => [...c, { user: ME.username, text: clean }]);
    setText('');
    setShowAll(true);
  };

  const visible = showAll ? comments : comments.slice(-2);

  return (
    <article className="app-glass overflow-hidden rounded-2xl">
      <header className="flex items-center gap-3 px-4 py-3">
        <button type="button" onClick={() => onOpenProfile(user.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
          <Avatar name={user.name} colors={user.colors} size={34} ring />
          <div className="min-w-0">
            <p className="flex items-center gap-1 truncate text-sm font-semibold">
              {user.username}
              {user.verified && <Verified size={13} />}
            </p>
            <p className="text-xs text-[#a0a0a0]">{post.time}</p>
          </div>
        </button>
        <button type="button" aria-label="More options" className="text-[#a0a0a0] hover:text-white">
          <Icon name="more" size={22} />
        </button>
      </header>

      <div
        className="relative flex aspect-square cursor-pointer select-none items-center justify-center overflow-hidden"
        style={{
          background: `radial-gradient(circle at 25% 25%, ${post.colors[0]}, transparent 62%), radial-gradient(circle at 78% 72%, ${post.colors[1]}, transparent 58%), #0b0b10`,
        }}
        onDoubleClick={like}
      >
        <span className="app-logo text-5xl opacity-90 drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] sm:text-6xl">{post.vibe}</span>
        {pop && (
          <span className="app-heart-pop pointer-events-none absolute text-white drop-shadow-[0_0_30px_rgba(246,38,129,0.9)]">
            <Icon name="heart" size={96} filled strokeWidth={0} />
          </span>
        )}
      </div>

      <div className="px-4 pb-4 pt-3">
        <div className="mb-2 flex items-center gap-4">
          <button type="button" aria-label="Like" onClick={() => setLiked((v) => !v)} className={`transition-transform active:scale-90 ${liked ? 'text-[#f62681]' : 'text-white hover:text-[#a0a0a0]'}`}>
            <Icon name="heart" size={26} filled={liked} />
          </button>
          <button type="button" aria-label="Comment" onClick={() => setShowAll(true)} className="text-white hover:text-[#a0a0a0]">
            <Icon name="comment" size={26} />
          </button>
          <button type="button" aria-label="Share" className="text-white hover:text-[#a0a0a0]">
            <Icon name="share" size={26} />
          </button>
          <button type="button" aria-label="Save" onClick={() => setSaved((v) => !v)} className={`ml-auto transition-transform active:scale-90 ${saved ? 'text-[#2a52be]' : 'text-white hover:text-[#a0a0a0]'}`}>
            <Icon name="bookmark" size={26} filled={saved} />
          </button>
        </div>

        <p className="text-sm font-semibold">{(post.likes + (liked ? 1 : 0)).toLocaleString('en-US')} likes</p>
        <p className="mt-1 text-sm">
          <button type="button" onClick={() => onOpenProfile(user.id)} className="mr-1.5 font-semibold">
            {user.username}
          </button>
          {post.caption}
        </p>

        {comments.length > 2 && !showAll && (
          <button type="button" onClick={() => setShowAll(true)} className="mt-1 text-sm text-[#a0a0a0] hover:text-white">
            View all {comments.length} comments
          </button>
        )}
        <div className="mt-1 flex flex-col gap-0.5">
          {visible.map((c, i) => (
            <p key={`${c.user}-${i}`} className="text-sm">
              <span className="mr-1.5 font-semibold">{c.user}</span>
              <span className="text-white/85">{c.text}</span>
            </p>
          ))}
        </div>

        <form onSubmit={submit} className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment…"
            className="app-input h-10 flex-1 rounded-full px-4 text-sm"
          />
          <button type="submit" disabled={!text.trim()} className="text-sm font-semibold text-[#f62681] transition-opacity disabled:opacity-30">
            Post
          </button>
        </form>
      </div>
    </article>
  );
}

/* --------------------------------- Stories -------------------------------- */

function StoryViewer({ user, onClose, onNext }: { user: User; onClose: () => void; onNext: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const t = window.setInterval(() => setProgress((p) => p + 2), 100);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (progress >= 100) onNext();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress]);

  return (
    <div className="app-fade fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md" onClick={onClose}>
      <div
        className="relative flex h-full max-h-[820px] w-full max-w-[440px] flex-col overflow-hidden sm:h-[92vh] sm:rounded-3xl"
        style={{
          background: `radial-gradient(circle at 25% 20%, ${user.colors[0]}, transparent 65%), radial-gradient(circle at 80% 80%, ${user.colors[1]}, transparent 60%), #0b0b10`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-black/60 to-transparent px-4 pb-8 pt-4">
          <div className="mb-3 h-[3px] w-full overflow-hidden rounded-full bg-white/25">
            <div className="app-gradient h-full" style={{ width: `${Math.min(progress, 100)}%` }} />
          </div>
          <div className="flex items-center gap-3">
            <Avatar name={user.name} colors={user.colors} size={34} />
            <p className="text-sm font-semibold">{user.username}</p>
            <p className="text-xs text-white/60">now</p>
            <button type="button" onClick={onClose} aria-label="Close story" className="ml-auto text-white/90 hover:text-white">
              <Icon name="x" size={26} />
            </button>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center px-8 text-center">
          <p className="app-logo text-4xl leading-snug sm:text-5xl">{user.story}</p>
        </div>

        <div className="flex items-center gap-3 px-4 pb-5">
          <input className="app-input h-11 flex-1 rounded-full px-4 text-sm" placeholder={`Reply to ${user.username}…`} />
          <button type="button" aria-label="Like story" className="text-white hover:text-[#f62681]">
            <Icon name="heart" size={26} />
          </button>
        </div>
      </div>
    </div>
  );
}
