"use client";
import React, { useState } from 'react';
import { Icon } from './Icons';
import { Avatar, Verified } from './Avatar';
import { USERS, formatCount, getUser, tilesFor } from './data';

type SearchProps = {
  following: Set<string>;
  onToggleFollow: (id: string) => void;
  onOpenProfile: (id: string) => void;
};

const EXPLORE = tilesFor('explore', 18);

export default function Search({ following, onToggleFollow, onOpenProfile }: SearchProps) {
  const [q, setQ] = useState('');
  const [recent, setRecent] = useState<string[]>(['luna', 'arjun', 'neo']);

  const term = q.trim().replace(/^@/, '').toLowerCase();
  const results = term
    ? USERS.filter((u) => `${u.username} ${u.name}`.toLowerCase().includes(term))
    : [];

  const open = (id: string) => {
    setRecent((r) => [id, ...r.filter((x) => x !== id)].slice(0, 6));
    onOpenProfile(id);
  };

  const row = (id: string, trailing: React.ReactNode) => {
    const u = getUser(id);
    return (
      <div key={id} className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5">
        <button type="button" onClick={() => open(id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
          <Avatar name={u.name} colors={u.colors} size={46} />
          <div className="min-w-0">
            <p className="flex items-center gap-1 truncate text-sm font-semibold">
              {u.username}
              {u.verified && <Verified size={13} />}
            </p>
            <p className="truncate text-sm text-[#a0a0a0]">
              {u.name} · {formatCount(u.followers)} followers
            </p>
          </div>
        </button>
        {trailing}
      </div>
    );
  };

  return (
    <div className="mx-auto w-full max-w-[720px] px-3 py-4 md:px-6 md:py-8">
      <div className="relative mb-5">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#a0a0a0]">
          <Icon name="search" size={20} />
        </span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search accounts"
          autoComplete="off"
          className="app-input h-12 rounded-2xl pl-12 pr-11 text-sm"
        />
        {q && (
          <button type="button" aria-label="Clear search" onClick={() => setQ('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a0a0a0] hover:text-white">
            <Icon name="x" size={18} />
          </button>
        )}
      </div>

      {term ? (
        <div className="app-glass rounded-2xl p-2">
          {results.length > 0 ? (
            results.map((u) =>
              row(
                u.id,
                <button
                  type="button"
                  onClick={() => onToggleFollow(u.id)}
                  className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition-all ${
                    following.has(u.id) ? 'app-glass-soft text-white hover:bg-white/10' : 'app-gradient app-glow text-white'
                  }`}
                >
                  {following.has(u.id) ? 'Following' : 'Follow'}
                </button>
              )
            )
          ) : (
            <p className="px-4 py-10 text-center text-sm text-[#a0a0a0]">
              No account found for <span className="text-white">&ldquo;{q.trim()}&rdquo;</span>
            </p>
          )}
        </div>
      ) : (
        <>
          {recent.length > 0 && (
            <section className="app-glass mb-6 rounded-2xl p-2">
              <div className="flex items-center justify-between px-3 py-2">
                <h2 className="text-sm font-semibold">Recent</h2>
                <button type="button" onClick={() => setRecent([])} className="text-xs font-semibold text-[#f62681] hover:text-[#ff529c]">
                  Clear all
                </button>
              </div>
              {recent.map((id) =>
                row(
                  id,
                  <button type="button" aria-label="Remove from recent" onClick={() => setRecent((r) => r.filter((x) => x !== id))} className="p-1 text-[#a0a0a0] hover:text-white">
                    <Icon name="x" size={18} />
                  </button>
                )
              )}
            </section>
          )}

          <h2 className="mb-3 px-1 text-sm font-semibold text-[#a0a0a0]">Explore</h2>
          <div className="grid grid-cols-3 gap-1 sm:gap-1.5">
            {EXPLORE.map((t, i) => {
              const owner = USERS[i % USERS.length];
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => open(owner.id)}
                  aria-label={`Open ${owner.username}`}
                  className={`group relative overflow-hidden rounded-lg ${i % 5 === 1 ? 'row-span-2' : 'aspect-square'}`}
                  style={{ background: `radial-gradient(circle at 25% 25%, ${t.colors[0]}, transparent 65%), radial-gradient(circle at 80% 80%, ${t.colors[1]}, transparent 60%), #0b0b10` }}
                >
                  <span className="absolute inset-0 flex items-center justify-center gap-1.5 bg-black/45 text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <Icon name="heart" size={18} filled strokeWidth={0} />
                    {formatCount(900 + ((i * 7919) % 9000))}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
