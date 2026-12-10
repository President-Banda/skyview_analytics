'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';

export default function HeroHeading() {
  const [paused, setPaused] = useState(false);
  const ControlIcon = paused ? Play : Pause;
  const controlLabel = paused ? 'Play handwriting animation' : 'Pause handwriting animation';

  return (
    <div className="relative">
      <h1 className="text-balance text-[clamp(1.75rem,8.5vw,2.25rem)] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
        Professional technology services{' '}
        <span className="sr-only">for your organization</span>
        <picture id="hero-handwriting" aria-hidden="true" className="mt-1 block w-[calc(100%-3rem)] max-w-lg sm:mt-2 motion-reduce:w-full">
          {!paused && <source media="(prefers-reduced-motion: no-preference)" srcSet="/images/hero-handwriting.svg" />}
          <Image
            src="/images/hero-handwriting-static.svg"
            alt=""
            width={722}
            height={107}
            unoptimized
            loading="eager"
            className="h-auto w-full"
          />
        </picture>
      </h1>
      <button
        type="button"
        aria-label={controlLabel}
        aria-controls="hero-handwriting"
        title={controlLabel}
        onClick={() => setPaused(!paused)}
        className="absolute bottom-0 left-[min(calc(100%-2.75rem),32.25rem)] hidden size-11 items-center justify-center rounded-full border border-blue-100 bg-white/80 text-blue-800 hover:border-blue-200 hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 motion-safe:inline-flex motion-safe:transition-colors"
      >
        <ControlIcon aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
