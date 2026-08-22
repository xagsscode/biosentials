import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f6f0] px-4 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <p className="font-display text-8xl font-bold text-[#1a5c38] opacity-20 mb-2">404</p>
        <h1 className="font-display text-2xl font-bold text-[#0f3d24] mb-3">Page not found</h1>
        <p className="text-gray-500 text-sm mb-8 max-w-sm mx-auto">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a5c38] text-white font-semibold rounded-full hover:bg-[#0f3d24] transition-colors"
        >
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
