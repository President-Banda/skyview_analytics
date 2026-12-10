'use client';

import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { featuredLayouts, galleryGrid } from '@/lib/gallery-layouts';
import affiliateStyles from './AffiliatesBarrel.module.css';

const GalleryPhotos = lazy(() => import('./GalleryPhotos'));
const CultureCarousel = lazy(() => import('./CultureCarousel'));
const CredentialStack = lazy(() => import('./CredentialStack'));
const AffiliatesBarrel = lazy(() => import('./AffiliatesBarrel'));

function DeferredPanel({ children, className, placeholder }) {
  const panelRef = useRef(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNearViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: '450px 0px' });
    observer.observe(panelRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={panelRef} className={className}>
      {nearViewport ? <Suspense fallback={placeholder}>{children}</Suspense> : placeholder}
    </div>
  );
}

export function DeferredGallery() {
  const placeholder = (
    <div aria-hidden="true" data-gallery-placeholder="">
      <div className={galleryGrid}>
        {featuredLayouts.map(({ className }, index) => (
          <div key={index} className={`bg-slate-800 ${className}`} />
        ))}
      </div>
      <div className="mt-6 h-[42px] w-48 rounded-full bg-slate-800 sm:mt-8" />
    </div>
  );

  return <DeferredPanel placeholder={placeholder}><GalleryPhotos /></DeferredPanel>;
}

export function DeferredCulture() {
  const placeholder = (
    <section aria-labelledby="culture-heading">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-5">
        <h3 id="culture-heading" className="subsection-heading">How We Work</h3>
        <div aria-hidden="true" className="h-[54px] w-36 rounded-full bg-slate-100" />
      </div>
      <div aria-hidden="true" className="lg:flex lg:gap-3">
        <div className="min-h-[18rem] grow-[2.4] basis-0 rounded-2xl bg-slate-100 lg:min-h-[22rem]" />
        <div className="hidden grow basis-0 rounded-2xl bg-slate-100 lg:block" />
        <div className="hidden grow basis-0 rounded-2xl bg-slate-100 lg:block" />
      </div>
    </section>
  );

  return <DeferredPanel placeholder={placeholder}><CultureCarousel /></DeferredPanel>;
}

export function DeferredCredentials({ credentials }) {
  const placeholder = (
    <section className="flex w-full min-w-0 flex-col justify-center border-t border-slate-200 bg-blue-50/70 p-4 sm:p-6 lg:border-l lg:border-t-0 xl:p-7">
      <h4 className="text-xl font-bold leading-tight tracking-tight text-neutral-900">Albert’s credentials</h4>
      <div aria-hidden="true" className="mt-6 h-[17rem] rounded-2xl bg-slate-200 sm:h-72 xl:h-[18.5rem]" />
      <div aria-hidden="true" className="mt-4 h-11 w-24 self-end rounded-full bg-slate-200" />
    </section>
  );

  return (
    <DeferredPanel className="flex min-w-0 sm:col-span-2 lg:col-span-1" placeholder={placeholder}>
      <CredentialStack credentials={credentials} />
    </DeferredPanel>
  );
}

export function DeferredAffiliates() {
  const placeholder = (
    <div aria-hidden="true" className="overflow-hidden rounded-2xl border border-blue-200 bg-blue-100/80">
      <div className={affiliateStyles.stage} />
      <div className="min-h-40 bg-white" />
    </div>
  );

  return <DeferredPanel placeholder={placeholder}><AffiliatesBarrel /></DeferredPanel>;
}
