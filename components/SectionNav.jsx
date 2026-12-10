"use client";
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

const waypointTransition = { type: 'spring', visualDuration: 0.26, bounce: 0 };

const sections = [
  { id: 'hero',        label: 'Home'        },
  { id: 'service-paths', label: 'Get Started' },
  { id: 'values',      label: 'Values'      },
  { id: 'services',    label: 'Services'    },
  { id: 'media-gallery', label: 'Gallery' },
  { id: 'client-stories', label: 'Client Work' },
  { id: 'credentials', label: 'Expertise' },
  { id: 'team',        label: 'Team'        },
  { id: 'contact',     label: 'Contact'     },
];

export default function SectionNav() {
  const [active,  setActive]  = useState('hero');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const onScroll = () => {
      const readingLine = Math.max(96, window.innerHeight * 0.22);
      const current = targets.findLast((target) => target.getBoundingClientRect().top <= readingLine);
      setActive(current?.id ?? 'hero');
      setVisible(window.scrollY > 200);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  if (!visible) return null;

  const onDark = active === 'media-gallery';
  const activeLabel = onDark ? 'text-blue-300' : 'text-blue-600';
  const idleLabel = onDark ? 'text-slate-300' : 'text-slate-500';

  return (
    <motion.nav layoutRoot className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 min-[1600px]:flex" aria-label="Page sections">
      {sections.map(({ id, label }) => {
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
