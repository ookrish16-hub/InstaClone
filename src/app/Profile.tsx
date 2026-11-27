"use client";
import React, { useState } from 'react';
import { Icon, IconName } from './Icons';
import { Avatar, Verified } from './Avatar';
import { User, formatCount, tilesFor } from './data';

type ProfileProps = {
  user: User;
  isMe: boolean;
  following: boolean;
  onToggleFollow: () => void;
  onMessage: () => void;
  onBack?: () => void;
};

type ProfileTab = 'posts' | 'reels' | 'saved';

const LockIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

export default function Profile({ user, isMe, following, onToggleFollow, onMessage, onBack }: ProfileProps) {
  const [tab, setTab] = useState<ProfileTab>('posts');

  const tabs: { id: ProfileTab; label: string; icon: IconName }[] = [
    { id: 'posts', label: 'Posts', icon: 'grid' },
    { id: 'reels', label: 'Reels', icon: 'reels' },
    ...(isMe ? [{ id: 'saved' as ProfileTab, label: 'Saved', icon: 'bookmark' as IconName }] : []),
  ];

  const count = tab === 'saved' ? 6 : Math.min(user.posts, 12);
  const tiles = tilesFor(`${user.id}-${tab}`, count);
  const followers = user.followers + (following ? 1 : 0);

  // Privacy Rule: Account is locked if private, not your profile, and you don't follow them
  const isLocked = Boolean(user.isPrivate && !isMe && !following);

  const stat = (value: number, label: string) => (
    <div className="text-center md:text-left">
      <span className="text-base font-semibold">{formatCount(value)}</span>
      <span className="ml-1.5 text-sm text-[#a0a0a0]">{label}</span>
    </div>
  );

  const softBtn = 'app-glass-soft rounded-xl px-5 py-2 text-sm font-semibold transition-colors hover:bg-white/15';

  return (
    <div className="mx-auto w-full max-w-[820px] px-3 py-4 md:px-6 md:py-8">
      <div className="app-glass overflow-hidden rounded-3xl">
        {onBack && (
          <button type="button" onClick={onBack} aria-label="Go back" className="flex items-center gap-1 px-4 pt-4 text-sm text-[#a0a0a0] transition-colors hover:text-white">
            <Icon name="back" size={20} />
            Back
          </button>
        )}

        {/* Profile Header (Always visible: Avatar, Name, Counts, Bio, Follow Button) */}
        <div className="flex flex-col items-center gap-5 px-6 pb-6 pt-6 md:flex-row md:items-start md:gap-10 md:px-10 md:pt-8">
          <Avatar name={user.name} colors={user.colors} size={104} ring />

          <div className="min-w-0 flex-1 text-center md:text-left">
            <div className="flex flex-col items-center gap-3 md:flex-row md:gap-4">
              <h1 className="flex items-center gap-1.5 text-xl font-semibold">
                {user.username}
                {user.verified && <Verified size={16} />}
              </h1>
              <div className="flex gap-2">
                {isMe ? (
                  <>
                    <button type="button" className={softBtn}>Edit profile</button>
                    <button type="button" className={softBtn}>Share profile</button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={onToggleFollow}
                      className={`rounded-xl px-6 py-2 text-sm font-semibold transition-all ${
                        following ? 'app-glass-soft hover:bg-white/15' : 'app-gradient app-glow'
                      }`}
                    >
                      {following ? 'Following' : 'Follow'}
                    </button>
                    {following && <button type="button" onClick={onMessage} className={softBtn}>Message</button>}
                  </>
                )}
              </div>
            </div>

            {/* Counts: Posts, Followers, Following */}
            <div className="mt-5 flex justify-center gap-6 md:justify-start md:gap-8">
              {stat(user.posts, 'posts')}
              {stat(followers, 'followers')}
              {stat(user.following, 'following')}
            </div>

            <p className="mt-4 text-sm font-semibold">{user.name}</p>
            <p className="mt-0.5 whitespace-pre-line text-sm text-white/80">{user.bio}</p>
          </div>
        </div>

        {/* Content Section: Render Lock Screen OR Media Grid */}
        {isLocked ? (
          <div className="flex flex-col items-center justify-center border-t border-white/10 p-12 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/20 text-white/80">
              <LockIcon />
            </div>
            <p className="text-base font-semibold">This Account is Private</p>
            <p className="mt-1 text-sm text-[#a0a0a0]">Follow this account to see their photos and videos.</p>
          </div>
        ) : (
          <>
            <div className="flex justify-center gap-10 border-t border-white/10">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`-mt-px flex items-center gap-2 border-t-2 px-2 py-3 text-xs font-semibold uppercase tracking-widest transition-colors ${
                    tab === t.id ? 'border-[#f62681] text-white' : 'border-transparent text-[#a0a0a0] hover:text-white'
                  }`}
                >
                  <Icon name={t.icon} size={16} />
                  {t.label}
                </button>
              ))}
            </div>

            <div className={`grid gap-1 p-1 ${tab === 'reels' ? 'grid-cols-3 sm:grid-cols-4' : 'grid-cols-3'}`}>
              {tiles.map((t, i) => (
                <div
                  key={t.id}
                  className={`group relative overflow-hidden rounded-lg ${tab === 'reels' ? 'aspect-[9/14]' : 'aspect-square'}`}
                  style={{ background: `radial-gradient(circle at 25% 25%, ${t.colors[0]}, transparent 65%), radial-gradient(circle at 80% 80%, ${t.colors[1]}, transparent 60%), #0b0b10` }}
                >
                  {tab === 'reels' && (
                    <span className="absolute left-2 top-2 text-white/90">
                      <Icon name="play" size={16} filled strokeWidth={0} />
                    </span>
                  )}
                  <span className="absolute inset-0 flex items-center justify-center gap-1.5 bg-black/45 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <Icon name="heart" size={18} filled strokeWidth={0} />
                    {formatCount(300 + ((i * 6151 + user.followers) % 9000))}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}