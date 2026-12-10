'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const slides = [
  {
    title: 'Learn by doing',
    description: 'We work through real problems, test ideas with hands-on demos, and use what we learn to improve how we build and run systems.',
    photo: '/images/gallery/dsc-6899.webp',
    alt: 'Albert Banda demonstrating a chart to a room of attendees',
    position: 'object-[57%_center]',
  },
  {
    title: 'Make learning part of the work',
    description: 'We invest in technical training and share what we learn through workshops, demonstrations, and instructor-led courses.',
    photo: '/images/training_one.jpg',
    alt: 'Workshop participants using laptops in a classroom',
    position: 'object-[60%_center]',
  },
  {
    title: 'Build with our community',
    description: 'From Lilongwe, we exchange ideas with practitioners and bring those conversations into our work with teams in Malawi and internationally.',
    photo: '/images/gallery/dsc-6978.webp',
    alt: 'Attendees gathered for a group photo after an event',
    position: 'object-[52%_center]',
  },
];

const arrowClass = 'inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-neutral-800 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 motion-safe:transition-colors';
const cardTransition = { layout: { type: 'spring', visualDuration: 0.32, bounce: 0 } };

export default function CultureCarousel() {
  const [active, setActive] = useState(0);

  function move(offset) {
    setActive((index) => (index + offset + slides.length) % slides.length);
  }

  function handleKeys(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return (
    <section aria-labelledby="culture-heading" aria-roledescription="carousel" onKeyDown={handleKeys}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-5">
        <h3 id="culture-heading" className="subsection-heading">How We Work</h3>
        <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 p-1">
          <p aria-live="polite" aria-atomic="true" className="px-2 text-sm font-semibold tabular-nums text-neutral-600">
            {active + 1} / {slides.length}
            <span className="sr-only"> · {slides[active].title}</span>
          </p>
          <button type="button" aria-label="Previous culture story" onClick={() => move(-1)} className={arrowClass}>
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button type="button" aria-label="Next culture story" onClick={() => move(1)} className={arrowClass}>
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>

      <div className="lg:flex lg:gap-3">
        {slides.map(({ title, description, photo, alt, position }, index) => {
          const selected = active === index;

          return (
            <motion.div
              key={title}
              layout
              layoutDependency={active}
              transition={cardTransition}
              style={{ borderRadius: 16 }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}`}
              className={`relative isolate min-w-0 overflow-hidden bg-slate-900 text-white lg:flex lg:min-h-[22rem] ${selected ? 'flex min-h-[18rem] grow-[2.4] basis-0' : 'hidden grow basis-0'}`}
            >
              <motion.div layout layoutDependency={active} transition={cardTransition} className="absolute inset-0">
                <Image
                  src={photo}
                  alt={alt}
                  fill
                  sizes={selected
                    ? '(min-width: 1360px) 720px, (min-width: 1024px) 56vw, 100vw'
                    : '(min-width: 1360px) 300px, (min-width: 1024px) 24vw, 100vw'}
                  loading="lazy"
                  className={`object-cover ${position}`}
                />
              </motion.div>
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-950/10" />
              <div aria-hidden="true" className={`absolute inset-0 bg-slate-950/25 motion-safe:transition-opacity ${selected ? 'opacity-0' : 'opacity-100'}`} />
              <motion.div layout="position" layoutDependency={active} transition={cardTransition} className="relative mt-auto w-full p-4 sm:p-6 lg:p-5">
                <h4 className={`text-balance font-bold leading-tight tracking-tight ${selected ? 'text-2xl sm:text-3xl' : 'text-lg'}`}>{title}</h4>
                {selected && <p className="culture-caption mt-2 max-w-lg text-pretty text-sm leading-relaxed text-neutral-100 sm:text-base">{description}</p>}
              </motion.div>
              <button
                type="button"
                aria-label={`Show ${title}`}
                aria-pressed={selected}
                onClick={() => setActive(index)}
                className="absolute inset-0 hidden rounded-2xl hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-blue-200 motion-safe:transition-colors lg:block"
              />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
