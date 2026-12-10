'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

const preference = '(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)';
const spring = { stiffness: 420, damping: 34, mass: 0.65 };
const clamp = (value, distance) => Math.max(-distance, Math.min(distance, value));

export default function SectionMagnet() {
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const width = useMotionValue(0);
  const height = useMotionValue(0);
  const opacity = useMotionValue(0);

  useEffect(() => {
    const media = window.matchMedia(preference);
    let current = null;
    let bounds = null;
    let primed = false;
    let padding = 0;

    function hide() {
      opacity.set(0);
      current = null;
      bounds = null;
    }

    function reset() {
      hide();
      primed = false;
    }

    function follow(event) {
      if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
      const link = event.target.closest('[data-section-magnet]');
      if (!link) {
        if (current) hide();
        return;
      }

      if (link !== current) {
        current = link;
        const pin = link.querySelector('[data-section-magnet-pin]');
        bounds = (pin ?? link).getBoundingClientRect();
        padding = pin ? 5 : 3;
        width.set(bounds.width + padding * 2);
        height.set(bounds.height + padding * 2);

        if (!primed || Math.abs(x.get() - bounds.left) > 180 || Math.abs(y.get() - bounds.top) > 100) {
          x.jump(bounds.left - padding);
          y.jump(bounds.top - padding);
          primed = true;
        }
      }

      const offsetX = clamp((event.clientX - bounds.left - bounds.width / 2) * 0.14, 6);
      const offsetY = clamp((event.clientY - bounds.top - bounds.height / 2) * 0.18, 4);
      x.set(bounds.left - padding + offsetX);
      y.set(bounds.top - padding + offsetY);
      opacity.set(1);
    }

    function unbind() {
      document.removeEventListener('pointermove', follow);
      document.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      window.removeEventListener('resize', reset);
      window.removeEventListener('scroll', reset, true);
      reset();
    }

    function sync() {
      unbind();
      if (!media.matches) return;
      document.addEventListener('pointermove', follow, { passive: true });
      document.addEventListener('pointerleave', reset);
      window.addEventListener('blur', reset);
      window.addEventListener('resize', reset);
      window.addEventListener('scroll', reset, { passive: true, capture: true });
    }

    sync();
    media.addEventListener('change', sync);
    return () => {
      unbind();
      media.removeEventListener('change', sync);
    };
  }, [height, opacity, width, x, y]);

  return (
    <motion.span
      aria-hidden="true"
      data-section-magnet-highlight=""
      style={{ x, y, width, height, opacity }}
      className="pointer-events-none fixed left-0 top-0 z-[60] rounded-full border border-blue-500/55 bg-sky-400/10 transition-opacity duration-150 motion-reduce:hidden"
    />
  );
}
