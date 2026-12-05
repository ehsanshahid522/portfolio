import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { FaMapMarkerAlt, FaCheckCircle, FaTerminal, FaLayerGroup, FaShieldAlt } from 'react-icons/fa';
import SpotlightCard from './common/SpotlightCard';

const tabs = [
  { id: 'profile', label: 'Profile', icon: <FaCheckCircle size={10} /> },
  { id: 'stack', label: 'Stack Spec', icon: <FaTerminal size={10} /> },
  { id: 'sla', label: 'Standards', icon: <FaShieldAlt size={10} /> },
];

const stackRows = [
  { layer: 'Frontend', value: 'React 19 · Next.js 15 · Tailwind' },
  { layer: 'Backend', value: 'Node.js · Express · FastAPI' },
  { layer: 'Database', value: 'MongoDB · PostgreSQL · Redis' },
  { layer: 'Mobile', value: 'React Native · Expo SDK' },
  { layer: 'AI / ML', value: 'PyTorch · OpenAI · Gemini · YOLOv8' },
];

const standardItems = [
  { title: 'Clean Modular Code', detail: 'Scalable component & API boundaries ready for team handoff.' },
  { title: 'Latency-First APIs', detail: 'Indexed queries, async pipelines & sub-500ms AI responses.' },
  { title: 'CI/CD Cloud Delivery', detail: 'Automated Vercel, Docker & cloud environment deployments.' },
  { title: 'Transparent Cadence', detail: 'Live staging previews & daily milestone updates.' },
];

const HeroShowcase = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <SpotlightCard className="p-4 sm:p-5 rounded-3xl border border-white/[0.1]">
      <div className="space-y-4">
        {/* Window Header + Interactive Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.07]">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
            <FaMapMarkerAlt className="text-primary" />
            <span>Lahore · Remote</span>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.07]">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                  activeTab === tab.id ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {activeTab === tab.id && (
                  <Motion.span
                    layoutId="hero-tab-pill"
                    className="absolute inset-0 rounded-lg bg-primary/20 border border-primary/35"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  />
                )}
                <span className="relative z-10 text-primary">{tab.icon}</span>
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Tab Body */}
        <AnimatePresence mode="wait">
          {activeTab === 'profile' && (
            <Motion.div
              key="profile"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-[#060913]">
                <img
                  src="/ehsan.jpg"
                  alt="Ehsan Shahid - Full Stack Developer"
                  className="w-full h-64 sm:h-72 object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <div className="px-3 py-1.5 rounded-xl bg-[#050814]/90 border border-white/10 backdrop-blur-md">
                    <div className="text-xs font-bold text-white">Ehsan Shahid</div>
                    <div className="text-[10px] font-mono text-slate-400">BSSE · UCP &apos;26</div>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-[#050814]/90 border border-emerald-500/25 backdrop-blur-md flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-[11px] font-mono text-emerald-300">SLA &lt;2h</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-white/[0.025] border border-white/[0.06] text-center">
                  <div className="font-mono text-xs sm:text-sm font-bold text-white">MERN</div>
                  <div className="text-[10px] text-slate-400">Full Stack</div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.025] border border-white/[0.06] text-center">
                  <div className="font-mono text-xs sm:text-sm font-bold text-primary">&lt;500ms</div>
                  <div className="text-[10px] text-slate-400">AI Inference</div>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.025] border border-white/[0.06] text-center">
                  <div className="font-mono text-xs sm:text-sm font-bold text-white">iOS/And</div>
                  <div className="text-[10px] text-slate-400">React Native</div>
                </div>
              </div>
            </Motion.div>
          )}

          {activeTab === 'stack' && (
            <Motion.div
              key="stack"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl bg-[#060913] border border-white/[0.08] p-4 space-y-3 min-h-[21rem] flex flex-col justify-between"
            >
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                <span className="text-[11px] font-mono text-primary flex items-center gap-1.5">
                  <FaLayerGroup size={11} /> architecture.config.ts
                </span>
                <span className="text-[10px] font-mono text-slate-500">v2026.4</span>
              </div>

              <div className="space-y-2.5">
                {stackRows.map((row) => (
                  <div
                    key={row.layer}
                    className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-between gap-3"
                  >
                    <span className="text-[11px] font-mono text-slate-400">{row.layer}</span>
                    <span className="text-xs font-mono text-slate-200 text-right">{row.value}</span>
                  </div>
                ))}
              </div>

              <div className="text-[11px] font-mono text-emerald-400 pt-1">
                ✓ Ready for production scale & CI/CD
              </div>
            </Motion.div>
          )}

          {activeTab === 'sla' && (
            <Motion.div
              key="sla"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl bg-[#060913] border border-white/[0.08] p-4 space-y-3 min-h-[21rem] flex flex-col justify-between"
            >
              <div className="text-[11px] font-mono uppercase tracking-wider text-primary border-b border-white/[0.06] pb-2.5">
                Engineering Guarantees
              </div>
              <div className="space-y-2.5">
                {standardItems.map((item) => (
                  <div
                    key={item.title}
                    className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] space-y-1"
                  >
                    <div className="text-xs font-semibold text-white flex items-center gap-2">
                      <FaCheckCircle className="text-emerald-400 size-3" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </Motion.div>
          )}
        </AnimatePresence>
      </div>
    </SpotlightCard>
  );
};

export default HeroShowcase;
