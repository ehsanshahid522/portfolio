import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowUp, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import SocialLinks from './common/SocialLinks';

const Footer = () => {
  return (
    <Motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="border-t border-white/[0.08] mt-24 relative bg-[#030611]/90 backdrop-blur-xl"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-[#030712] font-mono font-extrabold text-xs">
                ES
              </span>
              <span className="text-lg font-bold tracking-tight text-white">
                Ehsan Shahid<span className="text-primary">.</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Full Stack Software Engineer crafting scalable MERN platforms, React Native mobile apps, and production AI-powered web systems.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-medium text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Available for freelance & full-time roles</span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-300">
              Explore
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              {[
                { label: 'Home', to: '/' },
                { label: 'Projects', to: '/projects' },
                { label: 'Services', to: '/services' },
                { label: 'About', to: '/about' },
                { label: 'Book a Call', to: '/book-meeting' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities Column */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-300">
              Focus
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>MERN SaaS Systems</li>
              <li>AI & FastAPI Pipelines</li>
              <li>React Native Apps</li>
              <li>E-Commerce Dashboards</li>
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-300">
              Connect
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <a
                href="mailto:ehsanshahid522@gmail.com"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <FaEnvelope className="text-primary" />
                <span>ehsanshahid522@gmail.com</span>
              </a>
              <a
                href="https://wa.me/923457124397"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-emerald-400 transition-colors"
              >
                <FaWhatsapp className="text-emerald-400" />
                <span>+92 345 7124397</span>
              </a>
            </div>
            <SocialLinks className="flex items-center gap-2.5 pt-1" />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} <strong className="text-slate-300 font-semibold">Ehsan Shahid</strong>. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-slate-500">
              Press <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300">⌘K</kbd> for quick menu
            </span>
            <Motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Scroll to Top"
              className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-primary/40 transition-colors cursor-pointer"
            >
              <FaArrowUp size={11} />
            </Motion.button>
          </div>
        </div>
      </div>
    </Motion.footer>
  );
};

export default Footer;
