import { motion } from 'framer-motion';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './motion-constants';

export default function SectionWrapper({ children, className = '', id = '' }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
      className={`py-20 ${className}`}
    >
      {children}
    </motion.section>
  );
}
