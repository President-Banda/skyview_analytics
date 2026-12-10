"use client";

import { useEffect } from 'react';

export default function SectionReveals() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.dataset.reveal = 'entered';
        observer.unobserve(target);
      }
    }, { rootMargin: '0px 0px -24px' });

    document.querySelectorAll('[data-reveal=""]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
