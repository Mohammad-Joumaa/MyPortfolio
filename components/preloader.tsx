'use client';

import { useEffect, useState } from 'react';

interface PreloaderProps {
  name?: string;
  /** total duration of the count-up in ms */
  duration?: number;
}

export function Preloader({ name = 'Jad Chahine', duration = 1800 }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    // lock scroll while the preloader is up
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (count >= 100) {
      setDone(true);
      const unmountTimeout = setTimeout(() => setMounted(false), 600);
      return () => clearTimeout(unmountTimeout);
    }
    const stepTime = duration / 100;
    const timeout = setTimeout(() => setCount((c) => c + 1), stepTime);
    return () => clearTimeout(timeout);
  }, [count, duration]);

  if (!mounted) return null;

  return (
    <div
      className={[
        'fixed inset-0 z-[9999] flex flex-col items-center justify-center',
        'bg-background transition-opacity duration-500 ease-out',
        done ? 'opacity-0 pointer-events-none' : 'opacity-100',
      ].join(' ')}
      aria-hidden={done}
    >
      {/* name, top-left, matches header treatment */}
      <div className="absolute top-8 left-8 sm:top-10 sm:left-10 font-display text-base sm:text-lg font-bold text-foreground">
        {name}
        <span className="text-accent">.</span>
      </div>

      {/* big counting number */}
      <div className="font-display text-[6rem] sm:text-[8.5rem] font-black leading-none tracking-tight text-foreground tabular-nums">
        {count}
      </div>

      {/* thin progress bar */}
      <div className="mt-8 w-64 sm:w-80 h-[2px] bg-border/60 overflow-hidden">
        <div
          className="h-full bg-accent transition-[width] duration-75 ease-linear"
          style={{ width: `${count}%` }}
        />
      </div>
    </div>
  );
}