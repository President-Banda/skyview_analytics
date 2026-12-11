'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight, Handshake } from 'lucide-react';
import { motion, useReducedMotion, useSpring } from 'motion/react';
import { affiliates } from '@/lib/affiliates';
import styles from './AffiliatesBarrel.module.css';

const barrelPanelCount = 8;
const upcomingPanels = Array.from({ length: Math.max(0, barrelPanelCount - affiliates.length) }, (_, index) => ({
  id: `coming-soon-${index}`,
  name: 'Coming soon',
}));
const panels = [...affiliates, ...upcomingPanels];
const initialIndex = Math.max(0, panels.findIndex(({ id }) => id === 'mikacore'));
const degreesPerPanel = 360 / panels.length;
const degreesPerPixel = degreesPerPanel / 160;
// Size the barrel as a regular polygon with a gap between adjacent panels.
const barrelRadiusFactor = 1.14 / (2 * Math.tan(Math.PI / panels.length));
const controlClass = 'grid size-11 shrink-0 place-items-center rounded-full border border-slate-300 bg-white text-neutral-900 hover:border-blue-600 hover:text-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600';
const wrap = (index) => ((index % panels.length) + panels.length) % panels.length;

export default function AffiliatesBarrel() {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const currentTurn = useRef(initialIndex);
  const dragStart = useRef(0);
  const isPanning = useRef(false);
  const lastPanEnd = useRef(-Infinity);
  const reducedMotion = useReducedMotion();
  const rotation = useSpring(-initialIndex * degreesPerPanel, { stiffness: 180, damping: 28 });
  const active = panels[activeIndex];

  function goToTurn(turn) {
    currentTurn.current = turn;
    setActiveIndex(wrap(turn));
    if (reducedMotion) rotation.jump(-turn * degreesPerPanel);
    else rotation.set(-turn * degreesPerPanel);
  }

  function selectAffiliate(index) {
    const half = Math.floor(panels.length / 2);
    const offset = wrap(index - wrap(currentTurn.current) + half) - half;
    goToTurn(currentTurn.current + offset);
  }

  function handleKeys(event) {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    goToTurn(currentTurn.current + (event.key === 'ArrowRight' ? 1 : -1));
  }

  function beginPan() {
    isPanning.current = true;
    dragStart.current = rotation.get();
  }

  function pan(_, { offset }) {
    rotation.jump(dragStart.current + offset.x * degreesPerPixel);
  }

  function endPan(_, { velocity }) {
    isPanning.current = false;
    lastPanEnd.current = performance.now();
    const projectedRotation = velocity.x * 0.125 * degreesPerPixel;
    const momentum = Math.max(-degreesPerPanel, Math.min(degreesPerPanel, projectedRotation));
    goToTurn(Math.round(-(rotation.get() + momentum) / degreesPerPanel));
  }

  function handlePanelClick(event, index) {
    if (event.detail > 0 && (isPanning.current || performance.now() - lastPanEnd.current < 150)) {
      event.preventDefault();
      return;
    }
    if (index !== activeIndex) {
      event.preventDefault();
      selectAffiliate(index);
    }
  }

  return (
    <div role="region" aria-label="Affiliate profiles" aria-roledescription="carousel" onKeyDown={handleKeys} className="overflow-hidden rounded-2xl border border-blue-200 bg-white">
      <motion.div
        className={styles.stage}
        style={{ '--barrel-radius-factor': barrelRadiusFactor }}
        onPanStart={reducedMotion ? undefined : beginPan}
        onPan={reducedMotion ? undefined : pan}
        onPanEnd={reducedMotion ? undefined : endPan}
      >
        <div className={styles.camera}>
          <div className={styles.axle}>
            <motion.ul className={styles.barrel} style={{ rotateY: rotation }}>
              {panels.map(({ id, name, href, logo }, index) => {
                const selected = index === activeIndex;
                const PanelFace = href ? 'a' : 'button';

                return (
                  <li key={id} className={styles.panel} data-active={selected} style={{ '--panel-angle': `${index * degreesPerPanel}deg` }} aria-hidden={!selected}>
                    <PanelFace
                      href={href}
                      type={href ? undefined : 'button'}
                      tabIndex={selected && href ? 0 : -1}
                      draggable={false}
                      onClick={(event) => handlePanelClick(event, index)}
                      className={styles.face}
                    >
                      <span className={logo ? styles.brandedMark : styles.upcomingMark} aria-hidden="true">
                        {logo ? (
                          <Image
                            src={logo.src}
                            alt=""
                            width={logo.width}
                            height={logo.height}
                            sizes="(max-width: 600px) 144px, (max-width: 1000px) 24vw, 240px"
                            draggable={false}
                            className={styles.logo}
                            data-white-matte={logo.whiteMatte}
                          />
                        ) : <Handshake className="size-12 sm:size-16" strokeWidth={1.3} />}
                      </span>
                      <span className={styles.panelLabel}>
                        <span>{name}</span>
                        {href && <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />}
                      </span>
                    </PanelFace>
                    <span className={styles.reverse} aria-hidden="true" />
                  </li>
                );
              })}
            </motion.ul>
          </div>
        </div>
      </motion.div>

      <div className="flex min-h-40 flex-wrap items-start justify-between gap-x-8 gap-y-4 p-5 sm:p-6 lg:flex-nowrap lg:items-center">
        <div className="min-w-0 max-w-3xl">
          <div aria-live="polite" aria-atomic="true">
            <h3 className="text-xl font-bold leading-tight text-neutral-950">{active.name}</h3>
            {active.description && <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{active.description}</p>}
          </div>
          {active.href && (
            <a href={active.href} className="motion-link mt-2 inline-flex min-h-9 items-center gap-1.5 rounded-sm text-sm font-semibold text-blue-700 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
              Visit affiliate website <ArrowRight aria-hidden="true" className="motion-link-arrow size-4" />
            </a>
          )}
        </div>
        <div className="flex gap-2" aria-label="Affiliate navigation">
          <button type="button" className={controlClass} aria-label="Previous affiliate" onClick={() => goToTurn(currentTurn.current - 1)}>
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button type="button" className={controlClass} aria-label="Next affiliate" onClick={() => goToTurn(currentTurn.current + 1)}>
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
