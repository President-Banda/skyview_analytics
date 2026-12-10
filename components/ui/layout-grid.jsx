"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export function LayoutGrid({ cards }) {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  return (
    <>
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        {cards.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => setSelected(card)}
            aria-haspopup="dialog"
            className={cn(
              'group relative isolate flex min-h-44 items-end overflow-hidden rounded-2xl bg-slate-900 p-4 text-left text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 md:min-h-56 md:p-6',
              card.className,
            )}
          >
            <Image
              src={card.thumbnail}
              fill
              sizes={card.className.includes('col-span-2') ? '(min-width: 768px) 65vw, 100vw' : '(min-width: 768px) 33vw, 100vw'}
              className="-z-20 object-cover"
              alt=""
            />
            <span className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/95 via-slate-950/50 to-slate-950/5" />
            <span className="flex w-full items-end justify-between gap-3">
              <span className="max-w-sm text-balance text-lg font-bold leading-snug md:text-xl">{card.title}</span>
              <span aria-hidden="true" className="rounded-full bg-slate-950/65 px-2.5 py-0.5 text-xl">+</span>
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
        aria-label={selected?.title}
        className="m-auto max-h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-2xl bg-slate-900 p-0 text-white backdrop:bg-slate-950/70"
      >
        {selected && (
          <div className="relative overflow-hidden">
            <div className="relative aspect-[2/1]">
              <Image src={selected.thumbnail} alt="" fill sizes="(min-width: 640px) 576px, 100vw" className="object-cover" />
            </div>
            <button
              type="button"
              aria-label="Close course details"
              onClick={() => dialog.current.close()}
              className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-slate-950 text-2xl text-white hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span aria-hidden="true">×</span>
            </button>
            <div className="p-5 sm:p-8">{selected.content}</div>
          </div>
        )}
      </dialog>
    </>
  );
}
