"use client";

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { homepageSections } from '@/lib/homepage-navigation';
import Logo from './Images/Logo';

const links = homepageSections.filter(({ id }) => id !== 'hero');

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const MenuIcon = isOpen ? X : Menu;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b ${scrolled ? 'border-slate-100 bg-white/90 shadow-sm backdrop-blur-lg' : 'border-transparent bg-white'}`}>
      <nav aria-label="Main navigation" className="site-container flex h-20 items-center justify-between">
        <a href="#hero" aria-label="SkyView Analytics Center home" className="relative h-16 w-36 shrink-0 lg:w-32 xl:w-36">
          <Logo className="h-full w-full" />
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} data-section-magnet="" className="whitespace-nowrap rounded-lg px-1.5 py-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 xl:px-3">
              {label}
            </a>
          ))}
        </div>

        <a href="#quote" className="hidden rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 lg:inline-flex">
          Get Quote
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="rounded-lg p-2 text-neutral-600 transition-colors hover:bg-slate-100 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          <MenuIcon aria-hidden="true" className="size-5" />
        </button>
      </nav>

      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!isOpen} className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-slate-100 bg-white px-4 py-4 shadow-lg lg:hidden">
        <div className="space-y-1">
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setIsOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-blue-50 hover:text-blue-600">
              {label}
            </a>
          ))}
        </div>
        <div className="mt-2 border-t border-slate-100 pt-2">
          <a href="#quote" onClick={() => setIsOpen(false)} className="block rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700">
            Get Quote
          </a>
        </div>
      </nav>
    </header>
  );
}
