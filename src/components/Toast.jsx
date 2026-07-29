import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle, Info, AlertTriangle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Toast = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-400" />,
    info: <Info className="w-5 h-5 text-brand-blue" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-400" />
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 glass-card border border-white/30 dark:border-white/10 shadow-2xl rounded-2xl backdrop-blur-2xl"
      >
        {icons[toastMessage.type] || icons.info}
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          {toastMessage.message}
        </span>
      </motion.div>
    </AnimatePresence>
  );
};
