import React, { useState, useRef, useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { FaPalette, FaCheck } from 'react-icons/fa';
import { useTheme } from '../context/useTheme';

const themes = [
  { id: 'indigo', name: 'Indigo Nebula', primary: '#818cf8', accent: '#22d3ee' },
  { id: 'emerald', name: 'Emerald Matrix', primary: '#10b981', accent: '#34d399' },
  { id: 'gold', name: 'Sunset Gold', primary: '#f59e0b', accent: '#fb7185' },
  { id: 'crimson', name: 'Crimson Eclipse', primary: '#f43f5e', accent: '#fb7185' },
  { id: 'vaporwave', name: 'Vaporwave', primary: '#d946ef', accent: '#06b6d4' },
];

const ThemeSelector = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentThemeObj = themes.find((t) => t.id === theme) || themes[0];

  return (
    <div className="relative" ref={dropdownRef}>
      <Motion.button
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-primary/40 text-slate-300 hover:text-white transition-all text-xs font-medium backdrop-blur-md cursor-pointer"
        aria-label="Select Theme"
        title={`Theme: ${currentThemeObj.name}`}
      >
        <FaPalette className="text-primary" size={12} />
        <div className="flex items-center">
          <span className="w-2.5 h-2.5 rounded-full border border-black/30" style={{ backgroundColor: currentThemeObj.primary }} />
          <span className="w-2.5 h-2.5 rounded-full border border-black/30 -ml-1" style={{ backgroundColor: currentThemeObj.accent }} />
        </div>
      </Motion.button>

      <AnimatePresence>
        {isOpen && (
          <Motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 mt-2.5 w-52 rounded-2xl bg-[#090d16]/95 border border-white/12 p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl z-50 flex flex-col gap-0.5"
          >
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold px-3 py-1.5 border-b border-white/[0.06] mb-1">
              Color Theme
            </div>
            {themes.map((t) => (
              <button
                key={t.id}
                onClick={() => {
                  setTheme(t.id);
                  setIsOpen(false);
                }}
                className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-left text-xs font-medium transition-colors cursor-pointer ${
                  theme === t.id
                    ? 'bg-primary/15 text-white'
                    : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex">
                    <span className="w-3 h-3 rounded-full border border-black/40" style={{ backgroundColor: t.primary }} />
                    <span className="w-3 h-3 rounded-full border border-black/40 -ml-1" style={{ backgroundColor: t.accent }} />
                  </div>
                  <span>{t.name}</span>
                </div>
                {theme === t.id && (
                  <FaCheck className="text-primary text-[10px]" />
                )}
              </button>
            ))}
          </Motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ThemeSelector;
