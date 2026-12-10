'use client';

import { useRef } from 'react';
import { motion, useScroll } from 'motion/react';

const path = 'M 6 1 V 300 Q 6 311 10 316 L 15 325 Q 19 331 19 340 V 686 Q 19 696 15 704 L 10 713 Q 6 721 6 730 V 999';

export default function CultureTrace({ children }) {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 68%', 'end 68%'],
  });

  return (
    <div ref={sectionRef} className="relative pl-4 sm:pl-8">
      <svg
        aria-hidden="true"
        viewBox="0 0 25 1000"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-y-0 left-0 h-full w-3 overflow-visible sm:w-6"
      >
        <defs>
          <linearGradient id="culture-trace-gradient" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="rgb(var(--brand-ink))" />
            <stop offset="100%" stopColor="rgb(var(--brand-blue))" />
          </linearGradient>
        </defs>
        <path d={path} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" className="text-blue-200 motion-reduce:text-blue-400" />
        <motion.path
          d={path}
          fill="none"
          stroke="url(#culture-trace-gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: scrollYProgress }}
          className="motion-reduce:hidden"
        />
      </svg>
      {children}
    </div>
  );
}
