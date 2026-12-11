'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { awsCertifications } from '@/lib/credentials';

const arrowClass = 'grid size-11 shrink-0 place-items-center rounded-full border border-blue-200 bg-white text-blue-800 enabled:hover:border-blue-400 enabled:hover:bg-blue-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-40';

function getBadgeStep(strip) {
  const [first, second] = strip.children;
  if (!second) return first?.getBoundingClientRect().width ?? 0;
  return second.getBoundingClientRect().left - first.getBoundingClientRect().left;
}

export default function AwsCertifications() {
  const stripRef = useRef(null);
  const [range, setRange] = useState(null);
  const count = awsCertifications.length;

  function measureRange(strip) {
    const step = getBadgeStep(strip);
    if (!step) return;
    const visibleCount = Math.min(count, Math.round(strip.clientWidth / step));
    const first = Math.max(0, Math.min(count - visibleCount, Math.round(strip.scrollLeft / step)));
    const last = first + visibleCount;
    setRange((current) => current?.first === first && current.last === last ? current : { first, last });
  }

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const observer = new ResizeObserver(() => measureRange(strip));
    observer.observe(strip);
    return () => observer.disconnect();
  }, []);

  function move(direction) {
    const strip = stripRef.current;
    const step = getBadgeStep(strip);
    if (!step) return;
    const first = Math.round(strip.scrollLeft / step);
    strip.scrollTo({ left: (first + direction) * step });
  }

  return (
    <section id="aws-certifications" aria-labelledby="aws-certifications-heading" className="border-y border-blue-100 bg-blue-50/70 py-7 sm:py-9">
      <div className="site-container">
        <div className="mb-5">
          <h2 id="aws-certifications-heading" className="section-heading !text-3xl sm:!text-4xl">AWS Certifications</h2>
          <p className="mt-2 text-pretty text-sm leading-relaxed text-neutral-600 sm:text-base">
            Held by Albert Banda, SkyView founder and AWS Authorized Instructor.
          </p>
        </div>

        <ul
          id="aws-certification-badges"
          ref={stripRef}
          onScroll={(event) => measureRange(event.currentTarget)}
          className="grid snap-x snap-mandatory grid-flow-col auto-cols-[calc((100%-0.75rem)/2)] gap-3 overflow-x-auto [scrollbar-width:none] md:auto-cols-[calc((100%-2.25rem)/4)] [&::-webkit-scrollbar]:hidden"
        >
          {awsCertifications.map(({ name, type, badge }) => (
            <li key={name} className="min-w-0 snap-start">
              <a
                href={badge.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${name} on Credly`}
                className="group flex h-full flex-col items-center rounded-xl border border-blue-100 bg-white px-2 py-4 text-center hover:border-blue-300 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-600 sm:px-4"
              >
                <Image src={badge.image} alt="" width={144} height={144} unoptimized draggable={false} className="mb-2 size-20 object-contain sm:size-24" />
                <span className="text-pretty text-sm font-semibold leading-tight text-neutral-900 group-hover:underline group-hover:underline-offset-2 sm:text-base">
                  {name.replace(/^AWS Certified /, '').replace(` – ${type}`, '')}
                </span>
                <span className="mt-1 text-xs font-medium text-neutral-600">{type}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-3 flex items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm tabular-nums text-neutral-600">
            {range && `${range.first + 1}–${range.last} of ${count}`}
          </p>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous certifications" aria-controls="aws-certification-badges" className={arrowClass} onClick={() => move(-1)} disabled={!range || range.first === 0}>
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" aria-label="Next certifications" aria-controls="aws-certification-badges" className={arrowClass} onClick={() => move(1)} disabled={!range || range.last === count}>
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
