'use client';

import { ArrowUp } from 'lucide-react';

export function BackToTopLink() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-accent sm:text-[0.7rem]">
        Return
      </span>
      <button
        type="button"
        onClick={scrollToTop}
        className="group flex items-center gap-2 font-display text-lg font-bold text-foreground transition-colors hover:text-accent sm:text-xl"
      >
        Back to top
        <ArrowUp className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:text-accent" />
      </button>
    </div>
  );
}