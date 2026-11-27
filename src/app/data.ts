export const C = {
  cerulean: '#2a52be',
  rose: '#f62681',
  violet: '#5b2abe',
  cyan: '#22d3ee',
  amber: '#ffaa00',
  teal: '#14b8a6',
};

export const BRAND_GRADIENT = 'linear-gradient(135deg, #2a52be, #f62681)';

export type Pair = [string, string];

export type User = {
  id: string;
  username: string;
  name: string;
  bio: string;
  followers: number;
  following: number;
  posts: number;
  colors: Pair;
  online: boolean;
  verified?: boolean;
  story: string;
  isPrivate?: boolean;
};

export type Comment = { user: string; text: string };

export type Post = {
  id: string;
  userId: string;
  vibe: string;
  colors: Pair;
  caption: string;
  likes: number;
  time: string;
  comments: Comment[];
};

export type Reel = {
  id: string;
  userId: string;
  caption: string;
  music: string;
  likes: number;
  comments: number;
  shares: number;
  colors: [string, string, string];
  /** Optional: video URL */
  video?: string;
};

export type Msg = {
  id: string;
  from: 'me' | 'them' | 'call';
  text: string;
  time: string;
  call?: 'audio' | 'video';
};

export const ME: User = {
  id: 'me',
  username: 'chhota_don',
  name: 'Chhota Don',
  bio: 'Night owl ✦ cityscapes & neon\nBuilding my own little Instagram',
  followers: 1280,
  following: 312,
  posts: 9,
  colors: [C.cerulean, C.rose],
  online: true,
  story: 'Late night coding 🌙',
  verified: true,
  isPrivate: false,
};

export const USERS: User[] = [
  { id: 'luna', username: 'luna.nights', name: 'Luna Park', bio: 'Moon chaser · night photography 🌙', followers: 48200, following: 410, posts: 312, colors: [C.violet, C.rose], online: true, verified: true, story: 'Full moon tonight 🌕', isPrivate: true },
  { id: 'arjun', username: 'arjun.codes', name: 'Arjun Mehta', bio: 'Frontend dev · coffee · lo-fi', followers: 12400, following: 380, posts: 96, colors: [C.cerulean, C.cyan], online: true, story: 'Shipping on a Friday 😅', isPrivate: false },
  { id: 'mira', username: 'mira.frames', name: 'Mira Kapoor', bio: 'Street frames from Kolkata 📷', followers: 23100, following: 520, posts: 204, colors: [C.rose, C.amber], online: false, verified: true, story: 'Golden hour hunt', isPrivate: false },
  { id: 'neo', username: 'neo.drive', name: 'Neo Tanaka', bio: 'Night drives · neon · synthwave', followers: 9800, following: 290, posts: 143, colors: [C.cyan, C.violet], online: true, story: 'Neon rain tonight', isPrivate: true },
  { id: 'sana', username: 'sana.beats', name: 'Sana Iyer', bio: 'Singer-songwriter · new EP soon 🎶', followers: 31500, following: 640, posts: 88, colors: [C.rose, C.violet], online: false, verified: true, story: 'New demo dropping', isPrivate: false },
  { id: 'rohan', username: 'rohan.trails', name: 'Rohan Das', bio: 'Trails, tents & sunrise ⛰️', followers: 6700, following: 450, posts: 121, colors: [C.teal, C.cerulean], online: true, story: 'Summit at 5 AM', isPrivate: false },
  { id: 'zoe', username: 'zoe.draws', name: 'Zoe Alvarez', bio: 'Illustrator · doodles daily ✏️', followers: 15900, following: 700, posts: 267, colors: [C.amber, C.violet], online: false, story: 'Day 212 of doodling', isPrivate: false },
  { id: 'kabir', username: 'kabir.fit', name: 'Kabir Singh', bio: 'Fitness coach · 5 AM club', followers: 8200, following: 330, posts: 175, colors: [C.cerulean, C.teal], online: true, story: 'Leg day, no excuses', isPrivate: false },
  { id: 'ayla', username: 'ayla.cooks', name: 'Ayla Khan', bio: 'Home cook · biryani evangelist 🍛', followers: 19400, following: 560, posts: 233, colors: [C.amber, C.rose], online: false, story: 'Dum biryani ready', isPrivate: false },
];

export const POSTS: Post[] = [
  { id: 'p1', userId: 'luna', vibe: 'Moonlight', colors: [C.violet, C.cerulean], caption: 'The moon looked unreal tonight 🌙 #nightsky', likes: 4821, time: '2 hours ago', comments: [{ user: 'arjun.codes', text: 'Insane shot!' }, { user: 'neo.drive', text: 'Need this as a wallpaper' }] },
  { id: 'p2', userId: 'mira', vibe: 'Golden Hour', colors: [C.amber, C.rose], caption: 'Chasing light between the lanes of North Kolkata.', likes: 2310, time: '4 hours ago', comments: [{ user: 'luna.nights', text: 'That glow 😍' }, { user: 'zoe.draws', text: 'Colours are unreal' }] },
  { id: 'p3', userId: 'neo', vibe: 'Neon Drive', colors: [C.cyan, C.rose], caption: 'Rain, neon and an empty road. #synthwave', likes: 1984, time: '6 hours ago', comments: [{ user: 'sana.beats', text: 'This is an album cover' }, { user: 'kabir.fit', text: 'Take me along next time' }] },
  { id: 'p4', userId: 'sana', vibe: 'Studio Night', colors: [C.rose, C.violet], caption: 'Three hours into the mix. The EP is almost here 🎶', likes: 5640, time: '8 hours ago', comments: [{ user: 'mira.frames', text: 'Cannot wait!!' }, { user: 'arjun.codes', text: 'Putting it on loop already' }] },
  { id: 'p5', userId: 'rohan', vibe: 'Summit', colors: [C.teal, C.cerulean], caption: 'Worth every step. Sunrise from 4,200 m ⛰️', likes: 1207, time: '11 hours ago', comments: [{ user: 'kabir.fit', text: 'Beast mode' }, { user: 'ayla.cooks', text: 'Pack me a lunch next time' }] },
  { id: 'p6', userId: 'zoe', vibe: 'Doodle 212', colors: [C.amber, C.violet], caption: 'Day 212. Still not tired of doodling ✏️', likes: 3092, time: '13 hours ago', comments: [{ user: 'luna.nights', text: 'Frame this!' }, { user: 'neo.drive', text: 'The colours 🔥' }] },
  { id: 'p7', userId: 'ayla', vibe: 'Dum Biryani', colors: [C.amber, C.rose], caption: 'Sealed the handi with dough, waited 45 minutes. Worth it 🍛', likes: 2788, time: 'Yesterday', comments: [{ user: 'rohan.trails', text: 'Sending my plate over' }, { user: 'mira.frames', text: 'Recipe please!' }] },
  { id: 'p8', userId: 'arjun', vibe: 'Dark Mode', colors: [C.cerulean, C.violet], caption: 'My setup after midnight. Dark mode forever.', likes: 954, time: 'Yesterday', comments: [{ user: 'neo.drive', text: 'Clean desk, clean mind' }, { user: 'zoe.draws', text: 'That glow though' }] },
];

export const REELS: Reel[] = [
  { id: 'r1', userId: 'luna', caption: 'Chasing the full moon across the skyline 🌕 #moon #city', music: 'Original audio · luna.nights', likes: 18400, comments: 342, shares: 1210, colors: ['#1b1464', C.violet, C.rose] },
  { id: 'r2', userId: 'neo', caption: 'Midnight drive, windows down, volume up 🚗💨', music: 'Midnight drive mix · neo.drive', likes: 9240, comments: 118, shares: 640, colors: ['#052a3a', C.cyan, C.violet] },
  { id: 'r3', userId: 'rohan', caption: 'Sunrise hits different above the clouds ☀️', music: 'Original audio · rohan.trails', likes: 7310, comments: 96, shares: 402, colors: ['#08302e', C.teal, C.cerulean] },
  { id: 'r4', userId: 'sana', caption: 'Hook for the new EP. Tell me what you think 🎶', music: 'Unreleased demo · sana.beats', likes: 26100, comments: 1204, shares: 3880, colors: ['#3a0a24', C.rose, C.violet] },
  { id: 'r5', userId: 'mira', caption: 'Five frames, five lanes, one city 📷', music: 'Lo-fi city beats', likes: 5120, comments: 74, shares: 233, colors: ['#3a2200', C.amber, C.rose] },
];

export const REEL_COMMENTS: Comment[] = [
  { user: 'arjun.codes', text: 'This is so smooth 🔥' },
  { user: 'zoe.draws', text: 'Saving this for later' },
  { user: 'kabir.fit', text: 'Need the location!' },
  { user: 'ayla.cooks', text: 'Vibes are immaculate ✨' },
];

export const SEED_THREADS: Record<string, Msg[]> = {
  luna: [
    { id: 'l1', from: 'them', text: 'Did you see the moon tonight? 🌙', time: '9:41 PM' },
    { id: 'l2', from: 'me', text: 'Yes!! It looked unreal', time: '9:42 PM' },
    { id: 'l3', from: 'them', text: 'We should shoot the skyline this weekend', time: '9:44 PM' },
    { id: 'l4', from: 'them', text: 'I know a rooftop with a perfect view', time: '9:44 PM' },
  ],
  arjun: [
    { id: 'a1', from: 'me', text: 'Is the login page deployed yet?', time: '6:10 PM' },
    { id: 'a2', from: 'them', text: 'Yep, the flip animation is so smooth', time: '6:12 PM' },
    { id: 'a3', from: 'me', text: 'Nice, now the home feed 👀', time: '6:13 PM' },
  ],
  mira: [
    { id: 'm1', from: 'them', text: 'Sent you the Golden Hour edits', time: '2:05 PM' },
    { id: 'm2', from: 'them', text: 'Tell me if the warmth is too much', time: '2:05 PM' },
  ],
  neo: [
    { id: 'n1', from: 'me', text: 'That neon drive reel is crazy', time: 'Yesterday' },
    { id: 'n2', from: 'them', text: 'Thanks! Shot it in one take', time: 'Yesterday' },
  ],
  sana: [
    { id: 's1', from: 'them', text: 'Listen to the new demo and be honest', time: 'Mon' },
  ],
};

export const SEED_ORDER = ['luna', 'arjun', 'mira', 'neo', 'sana'];
export const SEED_UNREAD: Record<string, number> = { luna: 2, mira: 2 };

export function getUser(id: string): User {
  if (id === 'me') return ME;
  return USERS.find((u) => u.id === id) ?? USERS[0];
}

export function formatCount(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 10000) return Math.round(n / 1000) + 'K';
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(n);
}

const PALETTE = [C.cerulean, C.rose, C.violet, C.cyan, C.amber, C.teal];

export function tilesFor(seed: string, n: number): { id: string; colors: Pair }[] {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return Array.from({ length: n }, (_, i) => {
    const a = PALETTE[(h + i * 7 + Math.floor(i / 3) * 2) % PALETTE.length];
    let b = PALETTE[(h + i * 11 + 3 + Math.floor(i / 2)) % PALETTE.length];
    if (a === b) b = PALETTE[(h + i + 2) % PALETTE.length];
    return { id: `${seed}-${i}`, colors: [a, b] as Pair };
  });
}

export function fmtDuration(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function nowLabel(): string {
  return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}
