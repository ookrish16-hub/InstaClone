"use client";
import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';
import { Avatar, Verified } from './Avatar';
import { Msg, USERS, getUser } from './data';

export type CallKind = 'audio' | 'video';

type MessagesProps = {
  threads: Record<string, Msg[]>;
  order: string[];
  unread: Record<string, number>;
  typing: string | null;
  activeId: string | null;
  onOpenChat: (id: string | null) => void;
  onSend: (id: string, text: string) => void;
  onCall: (id: string, kind: CallKind) => void;
  onOpenProfile: (id: string) => void;
};

function preview(msgs: Msg[] | undefined): string {
  const last = msgs && msgs[msgs.length - 1];
  if (!last) return 'Say hi 👋';
  if (last.from === 'call') return last.text;
  return (last.from === 'me' ? 'You: ' : '') + last.text;
}

export default function Messages({ threads, order, unread, typing, activeId, onOpenChat, onSend, onCall, onOpenProfile }: MessagesProps) {
  const [filter, setFilter] = useState('');
  const [draft, setDraft] = useState('');
  const bodyRef = useRef<HTMLDivElement>(null);

  const active = activeId ? getUser(activeId) : null;
  const thread = activeId ? threads[activeId] ?? [] : [];

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [activeId, thread.length, typing]);

  const term = filter.trim().replace(/^@/, '').toLowerCase();
  const listIds = term
    ? USERS.filter((u) => `${u.username} ${u.name}`.toLowerCase().includes(term)).map((u) => u.id)
    : order;

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!activeId || !draft.trim()) return;
    onSend(activeId, draft);
    setDraft('');
  };

  return (
    <div className="flex h-full md:gap-4 md:p-4">
      {/* ------------------------------ Conversation list ----------------------------- */}
      <section className={`app-glass min-h-0 w-full flex-col md:w-[340px] md:shrink-0 md:rounded-3xl ${activeId ? 'hidden md:flex' : 'flex'}`}>
        <div className="px-5 pb-3 pt-5">
          <h1 className="mb-4 text-xl font-semibold">Messages</h1>
          <div className="relative">
            <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a0a0a0]">
              <Icon name="search" size={18} />
            </span>
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search people"
              autoComplete="off"
              className="app-input h-11 rounded-xl pl-10 pr-3 text-sm"
            />
          </div>
        </div>

        <div className="app-scroll min-h-0 flex-1 overflow-y-auto px-2 pb-3">
          {listIds.map((id) => {
            const u = getUser(id);
            const n = unread[id] ?? 0;
            const last = threads[id]?.[threads[id].length - 1];
            return (
              <button
                key={id}
                type="button"
                onClick={() => onOpenChat(id)}
                className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors hover:bg-white/5 ${activeId === id ? 'bg-white/10' : ''}`}
              >
                <Avatar name={u.name} colors={u.colors} size={50} online={u.online} />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1 truncate text-sm font-semibold">
                    {u.name}
                    {u.verified && <Verified size={13} />}
                  </p>
                  <p className={`truncate text-sm ${n > 0 ? 'font-medium text-white' : 'text-[#a0a0a0]'}`}>{preview(threads[id])}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className="text-[11px] text-[#a0a0a0]">{last?.time ?? ''}</span>
                  {n > 0 && <span className="app-gradient flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold">{n}</span>}
                </div>
              </button>
            );
          })}
          {listIds.length === 0 && (
            <p className="px-4 py-10 text-center text-sm text-[#a0a0a0]">{term ? 'No people found.' : 'No conversations yet. Search for someone to start one.'}</p>
          )}
        </div>
      </section>

      {/* --------------------------------- Chat thread -------------------------------- */}
      <section className={`app-glass min-h-0 min-w-0 flex-1 flex-col md:rounded-3xl ${activeId ? 'flex' : 'hidden md:flex'}`}>
        {active && activeId ? (
          <>
            <header className="flex items-center gap-3 border-b border-white/10 px-3 py-3 md:px-5">
              <button type="button" aria-label="Back to conversations" onClick={() => onOpenChat(null)} className="p-1 text-white md:hidden">
                <Icon name="back" size={26} />
              </button>
              <button type="button" onClick={() => onOpenProfile(active.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <Avatar name={active.name} colors={active.colors} size={42} online={active.online} />
                <div className="min-w-0">
                  <p className="flex items-center gap-1 truncate text-sm font-semibold">
                    {active.name}
                    {active.verified && <Verified size={13} />}
                  </p>
                  <p className="truncate text-xs text-[#a0a0a0]">
                    {typing === activeId ? 'typing…' : active.online ? 'Active now' : `@${active.username}`}
                  </p>
                </div>
              </button>
              <button type="button" aria-label={`Voice call ${active.name}`} onClick={() => onCall(active.id, 'audio')} className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 hover:text-[#5a7fee]">
                <Icon name="phone" size={22} />
              </button>
              <button type="button" aria-label={`Video call ${active.name}`} onClick={() => onCall(active.id, 'video')} className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 hover:text-[#f62681]">
                <Icon name="video" size={24} />
              </button>
            </header>

            <div ref={bodyRef} className="app-scroll flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto px-4 py-4 md:px-6">
              {thread.length === 0 && (
                <div className="my-auto flex flex-col items-center gap-3 text-center">
                  <Avatar name={active.name} colors={active.colors} size={84} ring />
                  <p className="text-base font-semibold">{active.name}</p>
                  <p className="text-sm text-[#a0a0a0]">@{active.username} · Say hi and start the conversation</p>
                </div>
              )}

              {thread.map((m) =>
                m.from === 'call' ? (
                  <div key={m.id} className="my-2 flex justify-center">
                    <span className="app-glass-soft inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs text-[#a0a0a0]">
                      <Icon name={m.call === 'video' ? 'video' : 'phone'} size={14} />
                      {m.text} · {m.time}
                    </span>
                  </div>
                ) : (
                  <div key={m.id} className={`app-fade-up flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[78%] rounded-2xl px-4 py-2 text-sm leading-snug ${
                        m.from === 'me' ? 'app-gradient rounded-br-md' : 'app-glass-soft rounded-bl-md'
                      }`}
                    >
                      {m.text}
                      <span className="ml-2 inline-block translate-y-0.5 text-[10px] text-white/50">{m.time}</span>
                    </div>
                  </div>
                )
              )}

              {typing === activeId && (
                <div className="flex justify-start">
                  <div className="app-glass-soft flex items-center gap-1 rounded-2xl rounded-bl-md px-4 py-3">
                    <span className="app-typing-dot h-1.5 w-1.5 rounded-full bg-white" />
                    <span className="app-typing-dot h-1.5 w-1.5 rounded-full bg-white" />
                    <span className="app-typing-dot h-1.5 w-1.5 rounded-full bg-white" />
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={submit} className="flex items-center gap-3 border-t border-white/10 px-3 py-3 md:px-5">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Message…"
                autoComplete="off"
                className="app-input h-11 flex-1 rounded-full px-5 text-sm"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!draft.trim()}
                className="app-gradient app-glow flex h-11 w-11 items-center justify-center rounded-full text-white transition-all disabled:opacity-40 disabled:hover:shadow-none"
              >
                <Icon name="send" size={20} />
              </button>
            </form>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="flex h-24 w-24 items-center justify-center rounded-full border border-white/20 text-white">
              <Icon name="send" size={44} strokeWidth={1.3} />
            </span>
            <h2 className="text-lg font-semibold">Your messages</h2>
            <p className="max-w-xs text-sm text-[#a0a0a0]">Chat privately, start a voice call, or jump on a video call with anyone you follow.</p>
          </div>
        )}
      </section>
    </div>
  );
}
