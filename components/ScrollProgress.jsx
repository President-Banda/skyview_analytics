"use client";
import { motion, useScroll } from 'motion/react';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-0.5 origin-left bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 motion-reduce:hidden"
      style={{
        scaleX: scrollYProgress,
      }}
    />
  );
}
