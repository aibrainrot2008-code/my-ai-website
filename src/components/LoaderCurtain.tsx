import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STUDIO_CONFIG } from '../data/studioData';

export function LoaderCurtain({
  skip,
  onComplete,
}: {
  skip: boolean;
  onComplete: () => void;
}) {
  const [count, setCount] = useState(skip ? 100 : 0);
  const [done, setDone] = useState(skip);

  useEffect(() => {
    if (skip) {
      onComplete();
      return;
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += Math.floor(Math.random() * 14) + 8;
      if (current >= 100) {
        current = 100;
        setCount(100);
        window.clearInterval(interval);
        window.setTimeout(() => {
          setDone(true);
          onComplete();
        }, 380);
      } else {
        setCount(current);
      }
    }, 65);

    return () => window.clearInterval(interval);
  }, [skip, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#15110E] text-[#F4EFE8] px-6 py-8 md:px-14 md:py-12"
          aria-label="Loading studio experience"
        >
          <div className="flex items-center justify-between text-xs tracking-[0.2em] uppercase text-[#C9B9A5]">
            <span>{STUDIO_CONFIG.city}</span>
            <span>Est. {STUDIO_CONFIG.foundedYear}</span>
          </div>

          <div className="my-auto text-center">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-serif-display text-4xl sm:text-6xl md:text-7xl tracking-tight text-[#F4EFE8]"
            >
              {STUDIO_CONFIG.studioName}
            </motion.p>
            <p className="mt-3 text-sm tracking-[0.14em] uppercase text-[#B08D57]">
              {STUDIO_CONFIG.tagline}
            </p>
          </div>

          <div className="flex items-end justify-between border-t border-[#F4EFE8]/15 pt-5">
            <span className="text-xs tracking-[0.18em] uppercase text-[#A69888]">
              Preparing architectural space
            </span>
            <span className="font-serif-display text-5xl md:text-6xl tabular-nums leading-none text-[#F4EFE8]">
              {String(count).padStart(3, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
