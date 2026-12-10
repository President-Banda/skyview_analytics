'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronDown, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

const photos = [
  { file: 'training_one.jpg', alt: 'Workshop participants working on laptops in a classroom' },
  { file: 'dsc-6899.webp', alt: 'Albert Banda points to a chart during a live demonstration' },
  { file: 'dsc-6848.webp', alt: 'Audience members watching a presentation from the front row' },
  { file: 'dsc-6883.webp', alt: 'A live software demonstration seen from behind the audience' },
  { file: 'training_two.jpg', alt: 'Participants looking towards a screen in a training room' },
  { file: 'dsc-6572.webp', alt: 'Albert seated with a laptop beside a technology display' },
  { file: 'dsc-6741.webp', alt: 'Albert working at a laptop on a lectern' },
  { file: 'dsc-6784.webp', alt: 'A presentation screen showing an image of a dog' },
  { file: 'dsc-6810-2.webp', alt: 'Albert in conversation beside an event display' },
  { file: 'dsc-6820.webp', alt: 'A presenter and audience looking at a screen during a demonstration' },
  { file: 'dsc-6823-2.webp', alt: 'Audience seated in front of a display with a colourful graphic' },
  { file: 'dsc-6827.webp', alt: 'Albert smiling behind a laptop at the lectern' },
  { file: 'dsc-6830.webp', alt: 'Albert looking at his laptop at the front of the room' },
  { file: 'dsc-6841.webp', alt: 'Albert addressing attendees from the lectern' },
  { file: 'dsc-6872.webp', alt: 'Wide view of the audience and a presentation slide' },
  { file: 'dsc-6876.webp', alt: 'Albert gesturing towards a slide with green bullet points' },
  { file: 'dsc-6880.webp', alt: 'Albert standing beside a screen during his presentation' },
  { file: 'dsc-6905.webp', alt: 'Albert at a laptop alongside a closing slide' },
  { file: 'dsc-6909.webp', alt: 'Side view of Albert speaking from the lectern' },
  { file: 'dsc-6910.webp', alt: 'Albert leaning towards the laptop at the lectern' },
  { file: 'dsc-6922.webp', alt: 'A speaker gesturing in front of a green display' },
  { file: 'dsc-6934.webp', alt: 'Albert using the laptop with a blue slide on screen' },
  { file: 'dsc-6950.webp', alt: 'A speaker holding a microphone beside the lectern' },
  { file: 'dsc-6974.webp', alt: 'A group of attendees posing beside a colourful mural' },
  { file: 'dsc-6975.webp', alt: 'Attendees standing together for a group portrait' },
  { file: 'dsc-6977.webp', alt: 'A wide group portrait from the event' },
  { file: 'dsc-6984-2.webp', alt: 'Attendees gathering around a table of refreshments' },
  { file: 'dsc-6993-2.webp', alt: 'Two attendees chatting beside an illustrated wall' },
  { file: 'dsc-6978.webp', alt: 'Attendees gathered for a group photo beneath a bicycle display' },
  { file: 'training_three.jpg', alt: 'Workshop participants seated around a U-shaped table' },
  { file: 'training_four.jpg', alt: 'An instructor working through an example with a small group' },
];

const featuredLayouts = [
  { className: 'col-span-2 aspect-[4/3] rounded-[1.5rem] sm:aspect-auto md:col-span-7', sizes: '(min-width: 1360px) 745px, (min-width: 768px) 58vw, 100vw' },
  { className: 'aspect-square rounded-tl-[2rem] rounded-tr-xl rounded-b-xl sm:aspect-auto md:col-span-5', sizes: '(min-width: 1360px) 530px, (min-width: 768px) 42vw, 50vw' },
  { className: 'aspect-square rounded-t-xl rounded-bl-[2rem] rounded-br-xl sm:aspect-auto md:col-span-4', sizes: '(min-width: 1360px) 425px, (min-width: 768px) 33vw, 50vw' },
  { className: 'aspect-square rounded-2xl sm:aspect-auto md:col-span-4', sizes: '(min-width: 1360px) 425px, (min-width: 768px) 33vw, 50vw' },
  { className: 'aspect-square rounded-t-xl rounded-bl-xl rounded-br-[2rem] sm:aspect-auto md:col-span-4', sizes: '(min-width: 1360px) 425px, (min-width: 768px) 33vw, 50vw' },
];

function photoSource({ file }) {
  return file.endsWith('.webp') ? `/images/gallery/${file}` : `/images/${file}`;
}

function GalleryTile({ photo, onOpen, sizes, className }) {
  return (
    <button
      type="button"
      aria-label={`View photo: ${photo.alt}`}
      aria-haspopup="dialog"
      onClick={onOpen}
      className={`group relative block w-full overflow-hidden bg-slate-800 ring-1 ring-inset ring-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 ${className}`}
    >
      <Image src={photoSource(photo)} alt="" fill sizes={sizes} className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105" />
      <span aria-hidden="true" className="absolute bottom-2 right-2 rounded-full bg-slate-950/85 p-2 text-white">
        <Maximize2 className="size-4" />
      </span>
    </button>
  );
}

const controlClass = 'inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-slate-800 text-white hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300';

export default function MediaGallery() {
  const dialogRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const activePhoto = photos[activeIndex];

  function openPhoto(index) {
    setActiveIndex(index);
    dialogRef.current.showModal();
  }

  function movePhoto(offset) {
    setActiveIndex((index) => (index + offset + photos.length) % photos.length);
  }

  function handleViewerKeys(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }

  return (
    <section id="media-gallery" aria-labelledby="gallery-heading" className="site-section overflow-hidden bg-slate-950 text-white">
      <div className="site-container">
        <div data-reveal="" className="section-header">
          <h2 id="gallery-heading" className="section-heading !text-white before:!bg-blue-400">Media Gallery</h2>
          <p className="section-intro !text-neutral-300">Live demos, training sessions, and the people who joined us.</p>
        </div>

        <div data-reveal="" className="grid grid-cols-2 gap-2.5 sm:auto-rows-[14rem] sm:gap-4 md:grid-cols-12 md:grid-rows-[clamp(13rem,26vw,24rem)_clamp(10rem,17vw,16rem)]">
          {featuredLayouts.map((layout, index) => (
            <GalleryTile key={photos[index].file} photo={photos[index]} onOpen={() => openPhoto(index)} {...layout} />
          ))}
        </div>

        <details className="group mt-6 sm:mt-8">
          <summary className="flex w-fit cursor-pointer list-none items-center gap-2 rounded-full border border-slate-500 px-4 py-2.5 text-sm font-bold text-white hover:border-blue-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Browse all {photos.length} photos</span>
            <span className="hidden group-open:inline">Show featured photos</span>
            <ChevronDown aria-hidden="true" className="size-4 motion-safe:transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {photos.slice(featuredLayouts.length).map((photo, index) => (
              <GalleryTile
                key={photo.file}
                photo={photo}
                onOpen={() => openPhoto(index + featuredLayouts.length)}
                sizes="(min-width: 1280px) 260px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="aspect-[4/3] rounded-xl"
              />
            ))}
          </div>
        </details>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Gallery photo viewer"
        onKeyDown={handleViewerKeys}
        onClose={() => setActiveIndex(null)}
        className="fixed m-auto max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-5xl rounded-2xl border border-slate-700 bg-slate-900 p-3 text-white shadow-2xl backdrop:bg-slate-950/85 sm:p-4"
      >
        <div className="mb-2 flex items-center justify-between gap-3">
          <p aria-live="polite" className="pl-2 text-sm font-semibold tabular-nums text-neutral-200">
            {activePhoto && `Photo ${activeIndex + 1} of ${photos.length}`}
          </p>
          <button type="button" aria-label="Close photo viewer" onClick={() => dialogRef.current.close()} className={controlClass}>
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        {activePhoto && (
          <div className="relative h-[min(66dvh,42rem)] overflow-hidden rounded-lg bg-slate-950">
            <Image src={photoSource(activePhoto)} alt={activePhoto.alt} fill sizes="(min-width: 1050px) 990px, 100vw" loading="eager" className="object-contain" />
          </div>
        )}
        <div className="mt-3 flex justify-between">
          <button type="button" aria-label="Previous photo" onClick={() => movePhoto(-1)} className={controlClass}>
            <ChevronLeft aria-hidden="true" className="size-5" />
          </button>
          <button type="button" aria-label="Next photo" onClick={() => movePhoto(1)} className={controlClass}>
            <ChevronRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </dialog>
    </section>
  );
}
