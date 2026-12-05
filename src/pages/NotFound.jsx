import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaHome, FaExclamationTriangle } from 'react-icons/fa';
import PageShell from '../components/PageShell';
import SpotlightCard from '../components/common/SpotlightCard';

const NotFound = () => {
  return (
    <PageShell title="404">
      <section className="min-h-[70vh] max-w-3xl mx-auto px-4 sm:px-6 py-20 flex items-center justify-center text-center">
        <Motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full"
        >
          <SpotlightCard className="p-8 sm:p-12 space-y-6 rounded-3xl">
            <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-400 mx-auto text-2xl">
              <FaExclamationTriangle />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 uppercase tracking-wider inline-block">
                Error 404
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Page Not Found
              </h1>
              <p className="text-sm text-slate-400 max-w-md mx-auto leading-relaxed pt-1">
                The route you requested could not be found. It may have been moved or renamed.
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.07] flex justify-center">
              <Link to="/" className="btn-primary text-xs sm:text-sm py-3 px-7">
                <FaHome size={13} />
                <span>Back to Home</span>
              </Link>
            </div>
          </SpotlightCard>
        </Motion.div>
      </section>
    </PageShell>
  );
};

export default NotFound;
