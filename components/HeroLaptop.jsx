'use client';

import { useRef, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import styles from './HeroLaptop.module.css';

const stickyLayoutQuery = '(min-width: 768px) and (min-height: 650px)';

function subscribeToStickyLayout(onChange) {
  const query = window.matchMedia(stickyLayoutQuery);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function getStickyLayout() {
  return window.matchMedia(stickyLayoutQuery).matches;
}

const keyboard = [
  ['esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', '●'],
  ['~', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '−', '+', 'delete'],
  ['tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
  ['caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'return'],
  ['shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'shift'],
  ['fn', 'ctrl', 'opt', '⌘', ' ', '⌘', 'opt', '←', '↑', '↓', '→'],
];

const keyWeights = [
  [1.4],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
  [1.45],
  [1.7, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.7],
  [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
  [1, 1, 1, 1.15, 5.2, 1.15, 1, 0.7, 0.7, 0.7, 0.7],
];

function LaptopDeck() {
  return (
    <div className={styles.chassis}>
      <span className={styles.hinge} />
      <span className={styles.speaker} />
      <div className={styles.keyboard}>
        {keyboard.map((row, rowIndex) => (
          <div key={row[1]} className={styles.keyRow}>
            {row.map((key, index) => (
              <span key={index} className={styles.key} style={{ flexGrow: keyWeights[rowIndex][index] ?? 1 }}>{key}</span>
            ))}
          </div>
        ))}
      </div>
      <span className={styles.speaker} />
      <span className={styles.trackpad} />
      <Image src="/images/sva_logo.svg" alt="" width={52} height={38} className={styles.chassisLogo} />
      <span className={styles.notch} />
    </div>
  );
}

export default function HeroLaptop({ children }) {
  const trackRef = useRef(null);
  const deviceRef = useRef(null);
  const stickyLayout = useSyncExternalStore(subscribeToStickyLayout, getStickyLayout, () => true);
  const { scrollYProgress } = useScroll({
    target: stickyLayout ? trackRef : deviceRef,
    offset: stickyLayout ? ['start 80px', 'end 80px'] : ['start 65%', 'center 50%'],
  });

  const progress = useSpring(scrollYProgress, { stiffness: 190, damping: 28, skipInitialAnimation: true });
  const rotateX = useTransform(progress, [0, 0.3, 0.66, 0.98], [-163, -108, -22, 0]);
  const coverVisibility = useTransform(() => rotateX.get() <= -90 ? 'visible' : 'hidden');
  const displayOpacity = useTransform(rotateX, [-90, -72], [0, 1]);
  const scale = useTransform(progress, [0.82, 0.98], [1, 1.1]);
  const screenY = useTransform(progress, [0.82, 0.86, 0.98], ['0%', '5%', '27%']);
  const reflection = useTransform(progress, [0.3, 0.78], [0.28, 0]);
  const deckOpacity = useTransform(progress, [0.66, 0.84], [1, 0]);

  return (
    <div className={styles.stage}>
      <div ref={trackRef} className={styles.track} aria-hidden="true" />
      <div className={`site-container grid items-center gap-7 py-10 sm:py-12 md:grid-cols-2 lg:gap-12 lg:py-14 ${styles.sticky}`}>
        {children}
        <figure ref={deviceRef} className={styles.device}>
          <motion.div
            aria-hidden="true"
            className={styles.deck}
            style={{ opacity: deckOpacity }}
          >
            <LaptopDeck />
          </motion.div>
          <motion.div className={styles.screen} style={{ y: screenY, scale, rotateX }}>
            <motion.div className={styles.cover} aria-hidden="true" style={{ visibility: coverVisibility }}>
              <Image src="/images/skyview-mark-engraved.svg" alt="" width={128} height={122} className={styles.coverLogo} />
            </motion.div>
            <motion.div className={styles.display} style={{ opacity: displayOpacity }}>
              <span aria-hidden="true" className={styles.camera} />
              <div className={styles.artwork}>
                <Image
                  src="/images/skyview-hero-screen.webp"
                  alt="SkyView Analytics Center in blue and violet pixel lettering on black"
                  fill
                  sizes="(min-width: 1360px) 630px, (min-width: 768px) 49vw, 100vw"
                  preload
                  className="object-contain"
                />
                <motion.span aria-hidden="true" className={styles.reflection} style={{ opacity: reflection }} />
              </div>
            </motion.div>
          </motion.div>
        </figure>
      </div>
      <div className={styles.runway} aria-hidden="true" />
    </div>
  );
}
