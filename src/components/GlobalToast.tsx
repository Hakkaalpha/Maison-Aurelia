import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const GlobalToast: React.FC = () => {
  const { toastMessage } = useAuth();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: -40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="fixed top-24 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
        >
          <div className="bg-[#14161A]/95 border border-[#C6A45E]/60 text-white px-5 py-2.5 rounded-full shadow-2xl backdrop-blur-xl flex items-center gap-2.5 font-mono text-xs font-bold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#C6A45E] animate-ping" />
            <Sparkles className="w-4 h-4 text-[#C6A45E]" />
            <span>{toastMessage}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default GlobalToast;
