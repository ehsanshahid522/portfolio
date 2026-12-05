import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaEnvelope, FaCalendarAlt } from 'react-icons/fa';
import SpotlightCard from './common/SpotlightCard';

const FreeConsultationBanner = () => {
  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16 text-center">
      <Motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <SpotlightCard
          spotlightColor="rgba(var(--primary-rgb), 0.2)"
          className="p-8 sm:p-14 space-y-6 relative overflow-hidden border border-primary/30 rounded-3xl"
        >
          <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-primary/20 blur-[90px] rounded-full" />

          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[11px] font-mono font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>Free Architecture & Strategy Call</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-2xl mx-auto">
            Ready to Ship Your Next{' '}
            <span className="gradient-text">Digital Product?</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
            Share your requirements and let&apos;s map out the architecture, timeline, and delivery plan within 24 hours.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="https://wa.me/923457124397?text=Hi%20Ehsan,%20I'd%20like%20to%20discuss%20my%20project%20idea."
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-xs sm:text-sm px-6 py-3.5"
            >
              <FaWhatsapp size={16} />
              <span>Chat on WhatsApp</span>
            </a>

            <Link
              to="/book-meeting"
              className="btn-outline text-xs sm:text-sm px-6 py-3.5"
            >
              <FaCalendarAlt size={13} className="text-primary" />
              <span>Book a Call</span>
            </Link>

            <a
              href="mailto:ehsanshahid522@gmail.com?subject=Project%20Inquiry"
              className="btn-outline text-xs sm:text-sm px-6 py-3.5"
            >
              <FaEnvelope size={13} className="text-primary" />
              <span>Send Email</span>
            </a>
          </div>
        </SpotlightCard>
      </Motion.div>
    </section>
  );
};

export default FreeConsultationBanner;
