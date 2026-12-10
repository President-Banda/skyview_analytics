"use client";
import { useState, useEffect } from 'react';

const sections = [
  { id: 'hero',        label: 'Home'        },
  { id: 'services',    label: 'Services'    },
  { id: 'credentials', label: 'Credentials' },
  { id: 'team',        label: 'Team'        },
  { id: 'contact',     label: 'Contact'     },
];

export default function SectionNav() {
  const [active,  setActive]  = useState('hero');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (hit) setActive(hit.target.id);
      },
      { threshold: [0.2, 0.5] }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => setVisible(window.scrollY > 200);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  if (!visible) return null;

  return (
    <nav className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 min-[1600px]:flex" aria-label="Page sections">
      {sections.map(({ id, label }) => {
        const isActive = active === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            className="group flex items-center gap-2.5"
            aria-label={`Go to ${label}`}
            aria-current={isActive ? 'location' : undefined}
          >
            <span className={`text-xs font-semibold ${isActive ? 'text-blue-600' : 'text-slate-500 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'}`}>
              {label}
            </span>
            <span aria-hidden="true" className={`block size-2 shrink-0 rounded-full ${isActive ? 'bg-blue-600 ring-2 ring-blue-400/40' : 'bg-slate-300 group-hover:bg-slate-400'}`} />
          </a>
        );
      })}
    </nav>
  );
}
