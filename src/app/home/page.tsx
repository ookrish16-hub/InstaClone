"use client";
import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from "@/app/lib/supabase/client";

import Feed from '@/app/Feed';
import Search from '@/app/Search';
import Reels from '@/app/Reels';
import Messages, { CallKind } from '@/app/Messages';
import Profile from '@/app/Profile';
import CallOverlay from '@/app/CallOverlay';
import CreatePostModal from '@/app/CreatePostModal';
import SettingsModal, { BgTheme } from '@/app/SettingsModal';

import { styles } from '@/app/theme';
import { Icon, IconName } from '@/app/Icons';
import { ME as DEFAULT_ME, Msg, Post, POSTS as INITIAL_POSTS, User, SEED_ORDER, SEED_THREADS, SEED_UNREAD, fmtDuration, getUser, nowLabel } from '@/app/data';

type Tab = 'home' | 'search' | 'reels' | 'messages' | 'profile';

const NAV: { tab: Tab; label: string; icon: IconName }[] = [
  { tab: 'home', label: 'Home', icon: 'home' },
  { tab: 'search', label: 'Search', icon: 'search' },
  { tab: 'reels', label: 'Reels', icon: 'reels' },
  { tab: 'messages', label: 'Messages', icon: 'message' },
  { tab: 'profile', label: 'Profile', icon: 'user' },
];

const REPLIES = ['Haha yes!', 'Omg same 😂', 'Send me the pics 📸', "Let's do it", 'Okay okay 👀'];
const uid = () => `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export default function AppHomePage() {
  const router = useRouter();
  const supabase = createClient();

  // Active User State dynamically synced with Supabase Session
  const [currentUser, setCurrentUser] = useState<User>(DEFAULT_ME);

  // Check Session & Sync User Metadata
  useEffect(() => {
    const verifyAndSyncUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/');
        return;
      }

      const meta = session.user.user_metadata;
      if (meta) {
        setCurrentUser({
          ...DEFAULT_ME,
          id: session.user.id,
          username: meta.username || session.user.email?.split('@')[0] || 'chhota_don',
          name: meta.full_name || 'Chhota Don',
        });
      }
    };
    verifyAndSyncUser();
  }, [router, supabase]);

  // Tab & Post State
  const [tab, setTab] = useState<Tab>('home');
  const [profileId, setProfileId] = useState<string | null>(null);
  const [following, setFollowing] = useState<Set<string>>(new Set(['luna', 'arjun', 'neo']));
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);

  // Modals & Custom Background Theme
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [bgTheme, setBgTheme] = useState<BgTheme>('cosmic-city');

  useEffect(() => {
    const savedTheme = localStorage.getItem('app_bg_theme') as BgTheme;
    if (savedTheme) setBgTheme(savedTheme);
  }, []);

  const changeTheme = (newTheme: BgTheme) => {
    setBgTheme(newTheme);
    localStorage.setItem('app_bg_theme', newTheme);
  };

  // Chat & Call state
  const [threads, setThreads] = useState<Record<string, Msg[]>>(SEED_THREADS);
  const [order, setOrder] = useState<string[]>(SEED_ORDER);
  const [unread, setUnread] = useState<Record<string, number>>(SEED_UNREAD);
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [typing, setTyping] = useState<string | null>(null);
  const [call, setCall] = useState<{ userId: string; kind: CallKind } | null>(null);

  const timers = useRef<number[]>([]);
  const viewingRef = useRef<string | null>(null);

  useEffect(() => {
    viewingRef.current = tab === 'messages' && !profileId ? activeChat : null;
  }, [tab, profileId, activeChat]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((t) => window.clearTimeout(t));
  }, []);

  const go = (t: Tab) => {
    setTab(t);
    setProfileId(null);
  };

  const openProfile = (id: string) => {
    if (id === 'me' || id === currentUser.id) {
      go('profile');
      return;
    }
    setProfileId(id);
  };

  const toggleFollow = (id: string) => {
    setFollowing((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handlePostCreated = (newPost: Post) => {
    const postWithUser = { ...newPost, userId: currentUser.id };
    setPosts((prev) => [postWithUser, ...prev]);
  };

  const addMsg = (id: string, m: Msg) => {
    setThreads((t) => ({ ...t, [id]: [...(t[id] ?? []), m] }));
    setOrder((o) => [id, ...o.filter((x) => x !== id)]);
    if (m.from === 'them' && viewingRef.current !== id) {
      setUnread((u) => ({ ...u, [id]: (u[id] ?? 0) + 1 }));
    }
  };

  const openChat = (id: string | null) => {
    setActiveChat(id);
    if (id) setUnread((u) => ({ ...u, [id]: 0 }));
  };

  const messageUser = (id: string) => {
    setProfileId(null);
    setTab('messages');
    openChat(id);
  };

  const sendMessage = (id: string, text: string) => {
    const clean = text.trim();
    if (!clean) return;
    addMsg(id, { id: uid(), from: 'me', text: clean, time: nowLabel() });

    const t1 = window.setTimeout(() => setTyping(id), 700);
    const t2 = window.setTimeout(() => {
      setTyping((cur) => (cur === id ? null : cur));
      addMsg(id, { id: uid(), from: 'them', text: REPLIES[Date.now() % REPLIES.length], time: nowLabel() });
    }, 2200);
    timers.current.push(t1, t2);
  };

  const startCall = (id: string, kind: CallKind) => setCall({ userId: id, kind });

  const endCall = (seconds: number, answered: boolean) => {
    if (!call) return;
    const label = call.kind === 'video' ? 'Video call' : 'Voice call';
    addMsg(call.userId, {
      id: uid(),
      from: 'call',
      call: call.kind,
      text: answered ? `${label} · ${fmtDuration(seconds)}` : `Cancelled ${label.toLowerCase()}`,
      time: nowLabel(),
    });
    setCall(null);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  const totalUnread = Object.values(unread).reduce((a, b) => a + b, 0);
  const profileUser = profileId ? getUser(profileId) : currentUser;
  const showProfile = profileId !== null || tab === 'profile';

  let content: React.ReactNode;
  if (showProfile) {
    content = (
      <div className="app-scroll h-full overflow-y-auto">
        <Profile
          key={profileUser.id}
          user={profileUser}
          isMe={profileUser.id === currentUser.id || profileUser.id === 'me'}
          following={following.has(profileUser.id)}
          onToggleFollow={() => toggleFollow(profileUser.id)}
          onMessage={() => messageUser(profileUser.id)}
          onBack={profileId ? () => setProfileId(null) : undefined}
        />
      </div>
    );
  } else if (tab === 'home') {
    content = (
      <div className="app-scroll h-full overflow-y-auto">
        <Feed following={following} onToggleFollow={toggleFollow} onOpenProfile={openProfile} />
      </div>
    );
  } else if (tab === 'search') {
    content = (
      <div className="app-scroll h-full overflow-y-auto">
        <Search following={following} onToggleFollow={toggleFollow} onOpenProfile={openProfile} />
      </div>
    );
  } else if (tab === 'reels') {
    content = <Reels following={following} onToggleFollow={toggleFollow} onOpenProfile={openProfile} />;
  } else {
    content = (
      <Messages
        threads={threads}
        order={order}
        unread={unread}
        typing={typing}
        activeId={activeChat}
        onOpenChat={openChat}
        onSend={sendMessage}
        onCall={startCall}
        onOpenProfile={openProfile}
      />
    );
  }

  const activeTab: Tab | null = profileId ? null : tab;

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden bg-[#050505] font-sans text-white">
      <style>{styles}</style>

      {/* Dynamic Theme Background */}
      <div className="pointer-events-none absolute inset-0 z-0 transition-all duration-700">
        {bgTheme === 'cosmic-city' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#111_0%,#050505_100%)]">
            <div className="app-stars" />
            <div className="app-orb app-orb-1" />
            <div className="app-orb app-orb-2" />
            <div className="app-orb app-orb-3" />
          </div>
        )}

        {bgTheme === 'neon-rose' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#2a081a_0%,#050505_100%)]">
            <div className="app-orb app-orb-2 opacity-80" />
            <div className="app-orb app-orb-3 opacity-60" />
          </div>
        )}

        {bgTheme === 'cerulean-cyber' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,#051330_0%,#050505_100%)]">
            <div className="app-orb app-orb-1 opacity-80" />
            <div className="app-orb app-orb-3 opacity-50" />
          </div>
        )}

        {bgTheme === 'midnight-obsidian' && (
          <div className="absolute inset-0 bg-[#000000]" />
        )}
      </div>

      <div className="relative z-10 flex h-full flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="app-glass app-edge-r hidden shrink-0 flex-col px-3 py-6 md:flex md:w-[84px] xl:w-[250px]">
          <button type="button" onClick={() => go('home')} aria-label="Home" className="mb-8 flex h-12 w-full items-center justify-center px-3 xl:justify-start">
            <span className="app-logo hidden text-3xl xl:inline">Instagram</span>
            <span className="app-logo text-2xl xl:hidden">Ig</span>
          </button>

          <nav className="flex flex-col gap-1">
            {NAV.map((n) => {
              const on = activeTab === n.tab;
              return (
                <button
                  key={n.tab}
                  type="button"
                  onClick={() => go(n.tab)}
                  aria-current={on ? 'page' : undefined}
                  className={`relative flex w-full items-center justify-center gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-white/5 xl:justify-start ${on ? 'bg-white/10 text-white' : 'text-white/70'}`}
                >
                  {on && <span className="app-gradient absolute bottom-2 left-0 top-2 w-[3px] rounded-full" />}
                  <span className="relative">
                    <Icon name={n.icon} size={26} strokeWidth={on ? 2.4 : 1.8} />
                    {n.tab === 'messages' && totalUnread > 0 && (
                      <span className="app-gradient absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold text-white">{totalUnread}</span>
                    )}
                  </span>
                  <span className={`hidden text-[15px] xl:inline ${on ? 'font-semibold' : ''}`}>{n.label}</span>
                </button>
              );
            })}

            {/* Create Button */}
            <button
              type="button"
              onClick={() => setIsCreateOpen(true)}
              className="relative flex w-full items-center justify-center gap-4 rounded-xl px-3 py-3 text-white/70 transition-colors hover:bg-white/5 hover:text-white xl:justify-start"
            >
              <Icon name="plus" size={26} />
              <span className="hidden text-[15px] font-semibold xl:inline">Create</span>
            </button>

            {/* Settings Button */}
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="relative flex w-full items-center justify-center gap-4 rounded-xl px-3 py-3 text-white/70 transition-colors hover:bg-white/5 hover:text-white xl:justify-start"
            >
              <Icon name="more" size={26} />
              <span className="hidden text-[15px] font-semibold xl:inline">Settings</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={handleLogout}
            className="mt-auto flex w-full items-center justify-center gap-4 rounded-xl px-3 py-3 text-white/70 hover:bg-white/5 hover:text-white xl:justify-start text-sm font-semibold"
          >
            <Icon name="x" size={20} />
            <span className="hidden xl:inline">Log out</span>
          </button>
        </aside>

        {/* Mobile Top Bar */}
        {tab === 'home' && !profileId && (
          <header className="app-glass app-edge-b flex shrink-0 items-center justify-between px-4 py-2.5 md:hidden">
            <span className="app-logo text-2xl">Instagram</span>
            <div className="flex items-center gap-3">
              <button type="button" aria-label="Create" onClick={() => setIsCreateOpen(true)} className="text-white">
                <Icon name="plus" size={26} />
              </button>
              <button type="button" aria-label="Messages" onClick={() => go('messages')} className="relative text-white">
                <Icon name="send" size={26} />
                {totalUnread > 0 && (
                  <span className="app-gradient absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold">{totalUnread}</span>
                )}
              </button>
            </div>
          </header>
        )}

        <main className="relative min-h-0 min-w-0 flex-1">{content}</main>

        {/* Mobile Bottom Nav */}
        <nav className="app-glass app-edge-t flex shrink-0 items-center justify-around px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 md:hidden">
          {NAV.map((n) => {
            const on = activeTab === n.tab;
            return (
              <button
                key={n.tab}
                type="button"
                onClick={() => go(n.tab)}
                aria-label={n.label}
                aria-current={on ? 'page' : undefined}
                className={`relative flex h-11 w-14 items-center justify-center rounded-xl transition-colors ${on ? 'text-white' : 'text-white/55'}`}
              >
                <Icon name={n.icon} size={26} strokeWidth={on ? 2.4 : 1.8} />
                {n.tab === 'messages' && totalUnread > 0 && (
                  <span className="app-gradient absolute right-2 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold text-white">{totalUnread}</span>
                )}
                {on && <span className="app-gradient absolute -bottom-0.5 h-1 w-1 rounded-full" />}
              </button>
            );
          })}
          <button type="button" onClick={() => setIsSettingsOpen(true)} className="flex h-11 w-14 items-center justify-center rounded-xl text-white/55">
            <Icon name="more" size={26} />
          </button>
        </nav>
      </div>

      {call && <CallOverlay key={`${call.userId}-${call.kind}`} user={getUser(call.userId)} kind={call.kind} onEnd={endCall} />}

      {/* Modals */}
      <CreatePostModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} onPostCreated={handlePostCreated} />
      <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} currentTheme={bgTheme} onSelectTheme={changeTheme} />
    </div>
  );
}