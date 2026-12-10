'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Award, Boxes, Cloud } from 'lucide-react';
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from 'motion/react';

const arrowClass = 'inline-grid size-11 shrink-0 place-items-center rounded-full border border-slate-300 bg-white text-slate-900 hover:border-blue-300 hover:text-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 motion-safe:transition-colors';
const dragLimits = { left: 0, right: 0 };
const variants = {
  behind: { y: -8, scale: 0.96, opacity: 0, zIndex: 10 },
  front: { x: 0, y: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 10 },
  away: (direction) => ({ x: -86 * direction, rotate: -6 * direction, opacity: 0, zIndex: 20 }),
};
const transition = { type: 'spring', visualDuration: 0.26, bounce: 0, opacity: { duration: 0.18 } };

function CredentialCard({ credential, move, reduced }) {
  const isPresent = useIsPresent();
  const { issuer, name, type, badge } = credential;
  const isLinux = issuer === 'The Linux Foundation';
  const isAws = issuer.startsWith('Amazon Web Services') || issuer.startsWith('AWS ');
  const Icon = isLinux ? Boxes : isAws ? Cloud : Award;
  const gradient = isLinux ? 'from-teal-950 to-slate-900' : 'from-slate-950 to-blue-950';

  function handleDragEnd(_, { offset, velocity }) {
    const distance = Math.abs(offset.x);
    if (distance >= 58 || (distance >= 22 && Math.abs(velocity.x) >= 480)) {
      move(offset.x < 0 ? 1 : -1);
    }
  }

  return (
    <motion.div
      aria-hidden={!isPresent}
      variants={variants}
      initial={reduced ? false : 'behind'}
      animate="front"
      exit={reduced ? undefined : 'away'}
      transition={reduced ? { duration: 0 } : transition}
      drag={reduced || !isPresent ? false : 'x'}
      dragConstraints={dragLimits}
      dragElastic={0.55}
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      className={`absolute inset-0 flex touch-pan-y select-none flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br p-4 text-white shadow-lg shadow-blue-950/15 min-[380px]:p-5 ${gradient} ${isPresent ? 'motion-safe:cursor-grab motion-safe:active:cursor-grabbing' : 'pointer-events-none'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-bold text-sky-100">{type}</span>
        {badge ? (
          <Image
            src={badge.image}
            alt=""
            width={128}
            height={128}
            unoptimized
            draggable={false}
            className="pointer-events-none size-[6.5rem] shrink-0 rounded-2xl bg-white p-1 object-contain min-[380px]:size-28 xl:size-32"
          />
        ) : (
          <Icon aria-hidden="true" strokeWidth={1.15} className="size-9 shrink-0 text-sky-300 sm:size-11" />
        )}
      </div>
      <div className="mt-2">
        <p className="text-sm font-semibold leading-snug text-sky-100">{issuer}</p>
        <h5 className="mt-1.5 text-pretty text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">{name}</h5>
      </div>
    </motion.div>
  );
}

export default function CredentialStack({ credentials }) {
  const [selection, setSelection] = useState({ index: 0, direction: 1 });
  const reduced = useReducedMotion();
  const credential = credentials[selection.index];

  function move(direction) {
    setSelection(({ index }) => ({
      index: (index + direction + credentials.length) % credentials.length,
      direction,
    }));
  }

  function handleKeys(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }

  return (
    <section
      aria-labelledby="founder-credentials-heading"
      aria-roledescription="carousel"
      onKeyDown={handleKeys}
      className="flex min-w-0 flex-col justify-center border-t border-slate-200 bg-blue-50/70 p-4 sm:col-span-2 sm:p-6 lg:col-span-1 lg:border-l lg:border-t-0 xl:p-7"
    >
      <h4 id="founder-credentials-heading" className="text-xl font-extrabold leading-tight tracking-tight text-slate-900">Albert’s credentials</h4>

      <div className="relative isolate mt-6 h-[17rem] sm:h-72 xl:h-[18.5rem]">
        <div aria-hidden="true" className="absolute inset-x-8 inset-y-0 -top-4 rounded-2xl border border-blue-200 bg-blue-100" />
        <div aria-hidden="true" className="absolute inset-x-4 inset-y-0 -top-2 rounded-2xl border border-blue-300 bg-blue-200" />
        <AnimatePresence initial={false} custom={selection.direction}>
          <CredentialCard key={credential.name} credential={credential} move={move} reduced={reduced} />
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <p aria-live="polite" aria-atomic="true" className="text-sm font-bold tabular-nums text-slate-700">
          {selection.index + 1} of {credentials.length}
          <span className="sr-only"> · {credential.name}</span>
        </p>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous credential" onClick={() => move(-1)} className={arrowClass}>
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button type="button" aria-label="Next credential" onClick={() => move(1)} className={arrowClass}>
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
