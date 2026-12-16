import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, X } from 'lucide-react';

interface EasterEggToastProps {
  open: boolean;
  onClose: () => void;
}

export const EasterEggToast: React.FC<EasterEggToastProps> = ({ open, onClose }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.96 }}
        transition={{ duration: 0.3 }}
        className="fixed right-4 bottom-4 left-4 z-50 rounded-2xl border border-violet-200 bg-white/95 p-4 shadow-xl shadow-violet-200/40 backdrop-blur-md sm:right-5 sm:bottom-5 sm:left-auto sm:max-w-sm"
        role="status"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-sky-100 text-violet-700">
            <Compass className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-600">
              Log Pose Locked · Grand Line Mode
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">
              “Adventure begins when curiosity meets craft.” Enjoy the sakura breeze — always ready to sail into new engineering challenges!
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss notification"
            className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);
