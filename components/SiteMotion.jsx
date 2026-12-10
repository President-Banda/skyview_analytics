'use client';

import { MotionConfig } from 'motion/react';

export default function SiteMotion({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
