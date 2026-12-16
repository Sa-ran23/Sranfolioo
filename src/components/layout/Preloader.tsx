import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogPoseCompass } from '../ui/AnimeMotifs';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 250 : 1050;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-sky-50 via-white to-violet-50 px-6"
          role="status"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-4 text-center"
          >
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-violet-200/80 bg-white shadow-lg shadow-violet-200/40">
              <LogPoseCompass className="h-12 w-12" spinning />
            </div>
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.26em] text-violet-600">
                Charting Course
              </p>
              <p className="mt-1 font-display text-lg font-bold tracking-tight text-slate-900">
                Sarankumar M
              </p>
            </div>
            <div className="h-1 w-44 overflow-hidden rounded-full bg-violet-100">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="royal-sky-bg h-full rounded-full"
              />
            </div>
          </motion.div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="mt-8 font-mono text-xs text-slate-400 transition-colors hover:text-violet-600"
          >
            Skip intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
