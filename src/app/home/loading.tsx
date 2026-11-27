// app/home/loading.tsx
import React from 'react';

export default function HomeLoading() {
  return (
    <div className="flex h-[100dvh] w-screen bg-[#050505] p-4 gap-4 overflow-hidden">
      {/* Sidebar Skeleton */}
      <div className="hidden md:flex w-[84px] xl:w-[250px] flex-col gap-6 rounded-2xl bg-white/5 p-6 animate-pulse border border-white/10">
        <div className="h-8 w-3/4 rounded-md bg-white/10 mb-8" />
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-10 w-full rounded-xl bg-white/10" />
        ))}
      </div>

      {/* Main Feed Skeleton */}
      <div className="flex-1 flex flex-col items-center gap-6 overflow-hidden pt-8">
        {/* Stories Skeleton */}
        <div className="w-full max-w-[540px] flex gap-4 overflow-hidden">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-16 w-16 shrink-0 rounded-full bg-white/10 animate-pulse" />
          ))}
        </div>

        {/* Post Skeleton */}
        <div className="w-full max-w-[540px] rounded-2xl bg-white/5 border border-white/10 p-4 animate-pulse">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-full bg-white/10" />
            <div className="flex flex-col gap-2 flex-1">
              <div className="h-3 w-32 rounded bg-white/10" />
              <div className="h-2 w-24 rounded bg-white/5" />
            </div>
          </div>
          <div className="w-full aspect-square rounded-xl bg-white/10 mb-4" />
          <div className="h-4 w-3/4 rounded bg-white/10 mb-2" />
          <div className="h-4 w-1/2 rounded bg-white/10" />
        </div>
      </div>
    </div>
  );
}