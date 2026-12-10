"use client";

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Images/Logo';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#media-gallery', label: 'Gallery' },
  { href: '#client-stories', label: 'Client Work' },
  { href: '#credentials', label: 'Expertise' },
  { href: '#team', label: 'Team' },
  { href: '#contact', label: 'Contact' },
];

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
      <nav className="site-container flex h-20 items-center justify-between">
        <a href="#hero" aria-label="SkyView Analytics Center home" className="relative h-16 w-36 shrink-0">
          <Logo className="h-full w-full" />
        </a>

        <div className="hidden items-center gap-0.5 md:flex">
          {links.map(({ href, label }) => (
            <a key={href} href={href} data-section-magnet="" className="whitespace-nowrap rounded-lg px-2 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 lg:px-3">
              {label}
            </a>
          ))}
        </div>

        <a href="#quote" className="hidden rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 md:inline-flex">
          Get Quote
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          <MenuIcon aria-hidden="true" className="size-5" />
        </button>
      </nav>

      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!isOpen} className="absolute inset-x-0 top-full border-t border-slate-100 bg-white px-4 py-4 shadow-lg md:hidden">
        <div className="space-y-1">
          {links.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setIsOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-blue-50 hover:text-blue-600">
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
