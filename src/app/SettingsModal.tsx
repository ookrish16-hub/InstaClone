"use client";
import React from 'react';
import { Icon } from './Icons';

export type BgTheme = 'cosmic-city' | 'neon-rose' | 'cerulean-cyber' | 'midnight-obsidian';

type SettingsModalProps = {
  isOpen: boolean;
  onClose: () => void;
  currentTheme: BgTheme;
  onSelectTheme: (theme: BgTheme) => void;
};

const THEMES: { id: BgTheme; name: string; previewGradient: string; desc: string }[] = [
  {
    id: 'cosmic-city',
    name: 'Cosmic Cityscape',
    previewGradient: 'linear-gradient(135deg, #111, #2a52be, #f62681)',
    desc: 'Animated stars, glowing orbs, and parallax city skyline.',
  },
  {
    id: 'neon-rose',
    name: 'Neon Cyber Glow',
    previewGradient: 'linear-gradient(135deg, #2a081a, #f62681, #5b2abe)',
    desc: 'Vibrant magenta highlights with fluid ambient pulse.',
  },
  {
    id: 'cerulean-cyber',
    name: 'Cerulean Deep Sky',
    previewGradient: 'linear-gradient(135deg, #051330, #2a52be, #00d2ff)',
    desc: 'Deep oceanic blue gradients with neon highlights.',
  },
  {
    id: 'midnight-obsidian',
    name: 'Midnight Glass',
    previewGradient: 'linear-gradient(135deg, #000000, #0c0c0c, #1a1a1a)',
    desc: 'Ultra sleek pitch-black glassmorphism look.',
  },
];

export default function SettingsModal({ isOpen, onClose, currentTheme, onSelectTheme }: SettingsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="app-fade fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4" onClick={onClose}>
      <div
        className="app-glass relative w-full max-w-xl max-h-[85vh] overflow-y-auto rounded-3xl p-6 border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <h2 className="text-xl font-semibold">Settings & Preferences</h2>
          <button type="button" onClick={onClose} className="text-[#a0a0a0] hover:text-white">
            <Icon name="x" size={22} />
          </button>
        </div>

        {/* Section 1: Home Page Background Theme Picker */}
        <section className="mb-8">
          <h3 className="text-sm font-semibold text-[#f62681] uppercase tracking-wider mb-2">Home Background Theme</h3>
          <p className="text-xs text-[#a0a0a0] mb-4">Choose your custom visual ambiance for the entire platform.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {THEMES.map((t) => {
              const active = currentTheme === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTheme(t.id)}
                  className={`flex flex-col items-start rounded-2xl p-4 text-left border transition-all ${
                    active ? 'border-[#f62681] bg-white/10 ring-2 ring-[#f62681]/50' : 'border-white/10 bg-white/5 hover:bg-white/10'
                  }`}
                >
                  <div className="h-12 w-full rounded-xl mb-3 shadow-inner" style={{ background: t.previewGradient }} />
                  <span className="font-semibold text-sm">{t.name}</span>
                  <span className="text-xs text-[#a0a0a0] mt-1">{t.desc}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Section 2: Account Privacy Settings */}
        <section className="mb-6 border-t border-white/10 pt-6">
          <h3 className="text-sm font-semibold text-[#2a52be] uppercase tracking-wider mb-4">Account & Privacy</h3>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Private Account</p>
                <p className="text-xs text-[#a0a0a0]">Only approved followers can see your posts and reels.</p>
              </div>
              <input type="checkbox" className="h-5 w-5 accent-[#f62681]" defaultChecked={false} />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Show Activity Status</p>
                <p className="text-xs text-[#a0a0a0]">Allow accounts you follow to see when you were last active.</p>
              </div>
              <input type="checkbox" className="h-5 w-5 accent-[#2a52be]" defaultChecked={true} />
            </div>
          </div>
        </section>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/15 font-semibold text-sm transition-colors mt-2"
        >
          Done
        </button>
      </div>
    </div>
  );
}