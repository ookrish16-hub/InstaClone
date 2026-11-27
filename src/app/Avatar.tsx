import React from 'react';
import { BRAND_GRADIENT, Pair } from './data';

type AvatarProps = {
  name: string;
  colors: Pair;
  /** Diameter of the avatar itself. A ring adds 8px around it. */
  size?: number;
  ring?: boolean;
  dimRing?: boolean;
  online?: boolean;
};

export function Avatar({ name, colors, size = 40, ring = false, dimRing = false, online = false }: AvatarProps) {
  const face = (
    <div
      className="flex select-none items-center justify-center rounded-full font-semibold text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`,
      }}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );

  const dot = Math.max(10, Math.round(size * 0.26));

  return (
    <div className="relative inline-flex shrink-0">
      {ring ? (
        <div className="rounded-full p-[2px]" style={{ background: dimRing ? 'rgba(255,255,255,0.25)' : BRAND_GRADIENT }}>
          <div className="rounded-full bg-[#050505] p-[2px]">{face}</div>
        </div>
      ) : (
        face
      )}
      {online && (
        <span
          className="absolute bottom-0 right-0 rounded-full border-2 border-[#0a0a0a] bg-[#22c55e]"
          style={{ width: dot, height: dot }}
        />
      )}
    </div>
  );
}

export function Verified({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-label="Verified" className="shrink-0">
      <circle cx="12" cy="12" r="11" fill="#2a52be" />
      <path d="m7 12.5 3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
