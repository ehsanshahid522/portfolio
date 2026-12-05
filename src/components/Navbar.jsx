import React, { useState } from 'react';
import { motion as Motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { NavLink, Link } from 'react-router-dom';
import { FaBars, FaTimes, FaDownload, FaArrowRight, FaSearch } from 'react-icons/fa';
import ThemeSelector from './ThemeSelector';

const Navbar = ({ onOpenCommand }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <Motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 bg-[#030611]/75 backdrop-blur-2xl border-b border-white/[0.07]"
    >
      {/* Scroll progress hairline */}
      <Motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-accent to-primary origin-left z-50"
        style={{ scaleX }}
      />
      <div className="nav-glow" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3 relative z-10">
          <Link to="/" className="flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-[#030712] font-mono font-extrabold text-xs shadow-md group-hover:scale-105 transition-transform">
              ES
            </span>
            <span className="text-base sm:text-lg font-bold tracking-tight text-white">
              Ehsan<span className="text-primary">.</span>
            </span>
          </Link>

          <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-medium text-emerald-400">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
            </span>
            <span>Open to Work</span>
          </span>
        </div>

        {/* Desktop Nav Pill Container */}
        <nav className="hidden md:flex items-center gap-1 px-1.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.07] relative z-10">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <Motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/[0.1] shadow-inner"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-2 relative z-10">
          {onOpenCommand && (
            <button
              onClick={onOpenCommand}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-400 hover:text-white text-xs transition-all cursor-pointer"
              title="Open Command Palette (Ctrl+K)"
            >
              <FaSearch size={10} />
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-black/40 border border-white/10 text-slate-300">
                ⌘K
              </kbd>
            </button>
          )}

          <ThemeSelector />

          <a
            href="/Ehsan_Shahid_Software_Engineer_Resume.pdf"
            download="Ehsan_Shahid_Software_Engineer_Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-outline text-xs px-3 py-2 rounded-xl flex items-center gap-1.5"
          >
            <FaDownload size={10} className="text-primary" />
            <span>CV</span>
          </a>

          <Link
            to="/contact"
            className="btn-primary text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5"
          >
            <span>Hire Me</span>
            <FaArrowRight size={10} />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2 relative z-10">
          {onOpenCommand && (
            <button
              onClick={onOpenCommand}
              className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300"
              aria-label="Open command palette"
            >
              <FaSearch size={14} />
            </button>
          )}
          <ThemeSelector />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.08] text-slate-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <Motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-white/10 bg-[#050814]/95 backdrop-blur-2xl px-4 pt-3 pb-5 space-y-2 overflow-hidden"
          >
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block text-sm font-semibold py-2.5 px-3.5 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-primary/15 text-primary border border-primary/25'
                      : 'text-slate-300 hover:bg-white/5'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
              <a
                href="/Ehsan_Shahid_Software_Engineer_Resume.pdf"
                download="Ehsan_Shahid_Software_Engineer_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-outline text-xs py-2.5 justify-center"
              >
                <FaDownload size={11} className="text-primary" /> Resume
              </a>
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="btn-primary text-xs py-2.5 justify-center"
              >
                Hire Me <FaArrowRight size={10} />
              </Link>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </Motion.header>
  );
};

export default Navbar;
