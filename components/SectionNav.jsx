"use client";
import { motion } from 'motion/react';
import { homepageSections } from '@/lib/homepage-navigation';

const waypointTransition = { type: 'spring', visualDuration: 0.26, bounce: 0 };

export default function SectionNav({ active }) {
  const onDark = active === 'media-gallery';
  const activeLabel = onDark ? 'text-blue-300' : 'text-blue-600';
  const idleLabel = onDark ? 'text-neutral-300' : 'text-neutral-500';

  return (
    <motion.nav layoutRoot className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 2xl:flex" aria-label="Page sections">
      {homepageSections.map(({ id, label }) => {
        const isActive = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            data-section-magnet=""
            className="group flex items-center gap-2.5"
            aria-label={`Go to ${label}`}
            aria-current={isActive ? 'location' : undefined}
          >
            <span className={`text-xs font-semibold ${isActive ? activeLabel : `${idleLabel} opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100`}`}>
              {label}
            </span>
            <span aria-hidden="true" data-section-magnet-pin="" className="relative block size-2 shrink-0 rounded-full bg-slate-300 group-hover:bg-slate-400">
              {isActive && (
                <motion.span
                  layoutId="active-section-waypoint"
                  transition={waypointTransition}
                  className={`absolute inset-0 rounded-full ring-2 ${onDark ? 'bg-blue-300 ring-blue-300/40' : 'bg-blue-600 ring-blue-400/40'}`}
                />
              )}
            </span>
          </a>
        );
      })}
    </motion.nav>
  );
}
