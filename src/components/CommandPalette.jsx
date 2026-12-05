import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  FaSearch, FaHome, FaUser, FaLayerGroup, FaFolderOpen,
  FaEnvelope, FaCalendarAlt, FaDownload, FaCopy, FaCheck,
  FaWhatsapp, FaGithub, FaLinkedin, FaPalette, FaArrowRight
} from 'react-icons/fa';
import { useTheme } from '../context/useTheme';

const THEME_OPTIONS = [
  { id: 'indigo', label: 'Theme: Indigo Nebula' },
  { id: 'emerald', label: 'Theme: Emerald Matrix' },
  { id: 'gold', label: 'Theme: Sunset Gold' },
  { id: 'crimson', label: 'Theme: Crimson Eclipse' },
  { id: 'vaporwave', label: 'Theme: Vaporwave' },
];

const CommandPalette = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();

  const commands = useMemo(() => [
    {
      group: 'Navigation',
      id: 'nav-home',
      label: 'Go to Home',
      hint: '/',
      icon: <FaHome />,
      action: () => { navigate('/'); onClose(); }
    },
    {
      group: 'Navigation',
      id: 'nav-projects',
      label: 'View Projects & Case Studies',
      hint: '/projects',
      icon: <FaFolderOpen />,
      action: () => { navigate('/projects'); onClose(); }
    },
    {
      group: 'Navigation',
      id: 'nav-services',
      label: 'Explore Services & Solutions',
      hint: '/services',
      icon: <FaLayerGroup />,
      action: () => { navigate('/services'); onClose(); }
    },
    {
      group: 'Navigation',
      id: 'nav-about',
      label: 'About Ehsan & Experience',
      hint: '/about',
      icon: <FaUser />,
      action: () => { navigate('/about'); onClose(); }
    },
    {
      group: 'Navigation',
      id: 'nav-book',
      label: 'Book a Strategy Call',
      hint: '/book-meeting',
      icon: <FaCalendarAlt />,
      action: () => { navigate('/book-meeting'); onClose(); }
    },
    {
      group: 'Navigation',
      id: 'nav-contact',
      label: 'Start a Project / Contact',
      hint: '/contact',
      icon: <FaEnvelope />,
      action: () => { navigate('/contact'); onClose(); }
    },
    {
      group: 'Quick Actions',
      id: 'act-copy-email',
      label: copiedEmail ? 'Email Copied to Clipboard!' : 'Copy Email (ehsanshahid522@gmail.com)',
      hint: 'Clipboard',
      icon: copiedEmail ? <FaCheck className="text-emerald-400" /> : <FaCopy />,
      action: () => {
        navigator.clipboard?.writeText('ehsanshahid522@gmail.com');
        setCopiedEmail(true);
        setTimeout(() => {
          setCopiedEmail(false);
          onClose();
        }, 900);
      }
    },
    {
      group: 'Quick Actions',
      id: 'act-resume',
      label: 'Download Resume (PDF)',
      hint: 'PDF',
      icon: <FaDownload />,
      action: () => {
        const a = document.createElement('a');
        a.href = '/Ehsan_Shahid_Software_Engineer_Resume.pdf';
        a.download = 'Ehsan_Shahid_Software_Engineer_Resume.pdf';
        a.target = '_blank';
        a.click();
        onClose();
      }
    },
    {
      group: 'Quick Actions',
      id: 'act-whatsapp',
      label: 'Chat on WhatsApp',
      hint: 'External',
      icon: <FaWhatsapp className="text-emerald-400" />,
      action: () => {
        window.open("https://wa.me/923457124397?text=Hi%20Ehsan,%20I'd%20like%20to%20discuss%20a%20project.", '_blank', 'noreferrer');
        onClose();
      }
    },
    {
      group: 'Social Profiles',
      id: 'soc-github',
      label: 'Open GitHub (@ehsanshahid522)',
      hint: 'External',
      icon: <FaGithub />,
      action: () => {
        window.open('https://github.com/ehsanshahid522', '_blank', 'noreferrer');
        onClose();
      }
    },
    {
      group: 'Social Profiles',
      id: 'soc-linkedin',
      label: 'Open LinkedIn Profile',
      hint: 'External',
      icon: <FaLinkedin />,
      action: () => {
        window.open('https://www.linkedin.com/in/chehsanshahid', '_blank', 'noreferrer');
        onClose();
      }
    },
    ...THEME_OPTIONS.map((t) => ({
      group: 'Appearance',
      id: `theme-${t.id}`,
      label: t.label,
      hint: theme === t.id ? 'Active' : 'Switch',
      icon: <FaPalette />,
      action: () => { setTheme(t.id); onClose(); }
    }))
  ], [navigate, onClose, copiedEmail, theme, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIndex, onClose]);

  const grouped = useMemo(() => {
    const map = new Map();
    filtered.forEach((item, idx) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push({ ...item, flatIndex: idx });
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {isOpen && (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-md flex items-start justify-center pt-[12vh] px-4"
        >
          <Motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[#090d16]/95 border border-white/12 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden backdrop-blur-2xl"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/8">
              <FaSearch className="text-slate-400 text-sm flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search pages, actions, themes..."
                className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              />
              <kbd className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-400">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-3">
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-500">
                  No matching commands found for "{query}"
                </div>
              ) : (
                grouped.map(([groupName, items]) => (
                  <div key={groupName} className="space-y-1">
                    <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                      {groupName}
                    </div>
                    {items.map((item) => {
                      const isActive = item.flatIndex === activeIndex;
                      return (
                        <button
                          key={item.id}
                          onMouseEnter={() => setActiveIndex(item.flatIndex)}
                          onClick={item.action}
                          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-primary/15 text-white border border-primary/25'
                              : 'text-slate-300 hover:bg-white/5 border border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className={`text-sm ${isActive ? 'text-primary' : 'text-slate-400'}`}>
                              {item.icon}
                            </span>
                            <span className="truncate font-medium">{item.label}</span>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <span className="text-[10px] font-mono text-slate-500">{item.hint}</span>
                            {isActive && <FaArrowRight className="text-[10px] text-primary" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 border-t border-white/8 bg-white/[0.02] flex items-center justify-between text-[10px] font-mono text-slate-500">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
              </div>
              <span>Ehsan Shahid Portfolio</span>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;

