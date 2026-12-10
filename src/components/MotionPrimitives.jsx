import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './motion-constants';

/**
 * Top reading progress bar linked to page scroll.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1a5c38] via-[#2d7a4f] to-[#c9860a] origin-left z-[60] pointer-events-none"
    />
  );
}

/**
 * Floating back-to-top button shown after scrolling down.
 */
export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 450);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          whileHover={{ y: -3, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
          aria-label="Scroll back to top"
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#0f3d24] text-white shadow-lg border border-white/20 flex items-center justify-center hover:bg-[#1a5c38] transition-colors"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/**
 * Reusable directional entrance animation triggered on scroll or mount.
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  duration = 0.65,
  y = 24,
  x = 0,
  immediate = false,
}) {
  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, y, x }}
        animate={{ opacity: 1, y: 0, x: 0 }}
        transition={{ duration, delay, ease: EASE_OUT_EXPO }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_OUT_EXPO }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const staggerContainer = {
  hidden: {},
  visible: (staggerDelay = 0.08) => ({
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.05,
    },
  }),
};

const staggerItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
  },
};

export function StaggerGroup({ children, className = '', staggerDelay = 0.08, as = 'div' }) {
  const Component = as === 'ol' ? motion.ol : as === 'ul' ? motion.ul : motion.div;
  return (
    <Component
      variants={staggerContainer}
      custom={staggerDelay}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ children, className = '', as = 'div' }) {
  const Component = as === 'li' ? motion.li : motion.div;
  return (
    <Component variants={staggerItem} className={className}>
      {children}
    </Component>
  );
}

/**
 * Subtle animated ambient background orbs for dark hero and CTA surfaces.
 */
export function AmbientOrbs({ variant = 'hero' }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        animate={{
          x: [0, 18, -10, 0],
          y: [0, -14, 12, 0],
          scale: [1, 1.06, 0.98, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -top-28 -right-24 rounded-full blur-3xl ${
          variant === 'hero'
            ? 'w-[460px] h-[460px] bg-[#2d7a4f]/25'
            : 'w-[340px] h-[340px] bg-[#c9860a]/15'
        }`}
      />
      <motion.div
        animate={{
          x: [0, -16, 14, 0],
          y: [0, 16, -12, 0],
          scale: [1, 0.96, 1.05, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute -bottom-24 -left-20 rounded-full blur-3xl ${
          variant === 'hero'
            ? 'w-[380px] h-[380px] bg-[#c9860a]/12'
            : 'w-[280px] h-[280px] bg-white/10'
        }`}
      />
    </div>
  );
}
