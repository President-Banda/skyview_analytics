'use client';

import { useEffect } from 'react';
import { motion, useSpring } from 'motion/react';

const preference = '(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)';
const followSpring = { stiffness: 340, damping: 30, mass: 0.7 };
const fadeSpring = { stiffness: 150, damping: 21, mass: 0.7 };
const clamp = (value, distance) => Math.max(-distance, Math.min(distance, value));

export default function SectionMagnet() {
  const x = useSpring(0, followSpring);
  const y = useSpring(0, followSpring);
  const width = useSpring(0, followSpring);
  const height = useSpring(0, followSpring);
  const opacity = useSpring(0, fadeSpring);
  const scale = useSpring(0.96, fadeSpring);

  useEffect(() => {
    const media = window.matchMedia(preference);
    let current = null;
    let bounds = null;
    let padding = 0;
    let releaseTimer;

    function cancelRelease() {
      window.clearTimeout(releaseTimer);
      releaseTimer = undefined;
    }

    function release() {
      cancelRelease();
      opacity.set(0);
      scale.set(0.96);
      current = null;
      bounds = null;
    }

    function follow(event) {
      if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
      const link = event.target.closest('[data-section-magnet]');
      if (!link) {
        if (current && releaseTimer === undefined) releaseTimer = window.setTimeout(release, 65);
        return;
      }

      cancelRelease();
      if (link !== current) {
        current = link;
        const pin = link.querySelector('[data-section-magnet-pin]');
        bounds = (pin ?? link).getBoundingClientRect();
        padding = pin ? 5 : 3;
        const targetWidth = bounds.width + padding * 2;
        const targetHeight = bounds.height + padding * 2;

        if (opacity.get() < 0.06) {
          x.jump(bounds.left - padding);
          y.jump(bounds.top - padding);
          width.jump(targetWidth);
          height.jump(targetHeight);
        } else {
          width.set(targetWidth);
          height.set(targetHeight);
        }
        opacity.set(1);
        scale.set(1);
      }

      const offsetX = clamp((event.clientX - bounds.left - bounds.width / 2) * 0.12, 4);
      const offsetY = clamp((event.clientY - bounds.top - bounds.height / 2) * 0.14, 3);
      x.set(bounds.left - padding + offsetX);
      y.set(bounds.top - padding + offsetY);
    }

    function unbind() {
      document.removeEventListener('pointermove', follow);
      document.removeEventListener('pointerleave', release);
      window.removeEventListener('blur', release);
      window.removeEventListener('resize', release);
      window.removeEventListener('scroll', release, true);
      release();
      opacity.jump(0);
      scale.jump(0.96);
    }

    function sync() {
      unbind();
      if (!media.matches) return;
      document.addEventListener('pointermove', follow, { passive: true });
      document.addEventListener('pointerleave', release);
      window.addEventListener('blur', release);
      window.addEventListener('resize', release);
      window.addEventListener('scroll', release, { passive: true, capture: true });
    }

    sync();
    media.addEventListener('change', sync);
    return () => {
      unbind();
      media.removeEventListener('change', sync);
    };
  }, [height, opacity, scale, width, x, y]);

  return (
    <motion.span
      aria-hidden="true"
      data-section-magnet-highlight=""
      style={{ x, y, width, height, opacity, scale }}
      className="pointer-events-none fixed left-0 top-0 z-[60] rounded-full border border-blue-500/45 bg-blue-500/[0.06] [contain:layout_paint] motion-reduce:hidden"
    />
  );
}
