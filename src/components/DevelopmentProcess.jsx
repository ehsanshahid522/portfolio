import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaPalette, FaCode, FaCheckDouble, FaRocket, FaCheckCircle } from 'react-icons/fa';
import SectionHeader from './common/SectionHeader';
import SpotlightCard from './common/SpotlightCard';

const steps = [
  {
    step: '01',
    title: 'Discovery & Scope',
    duration: 'Day 1–2',
    desc: 'Aligning on product goals, technical constraints, and delivery milestones before writing a single line of code.',
    deliverables: ['Technical specification & user flows', 'Database & API contract outline', 'Fixed milestone roadmap'],
    icon: <FaSearch className="text-cyan-400" />
  },
  {
    step: '02',
    title: 'System Architecture',
    duration: 'Day 3–5',
    desc: 'Designing clean UI/UX flows alongside scalable database schemas, REST endpoints, and component hierarchies.',
    deliverables: ['Interactive UI component structure', 'MongoDB / SQL schema modeling', 'Auth & security flow design'],
    icon: <FaPalette className="text-purple-400" />
  },
  {
    step: '03',
    title: 'Iterative Engineering',
    duration: 'Week 1–3',
    desc: 'Shipping clean, modular React, Node.js, React Native, or AI microservice code with continuous staging previews.',
    deliverables: ['Live staging preview URLs', 'Modular frontend & API commits', 'Third-party & AI integrations'],
    icon: <FaCode className="text-emerald-400" />
  },
  {
    step: '04',
    title: 'QA & Performance',
    duration: 'Final Sprint',
    desc: 'Auditing API latency, accessibility, security edge cases, and responsiveness across every breakpoint.',
    deliverables: ['Cross-device responsive QA', 'API load & latency benchmarks', 'Lighthouse & SEO metadata audit'],
    icon: <FaCheckDouble className="text-amber-400" />
  },
  {
    step: '05',
    title: 'Launch & Scale',
    duration: 'Handoff',
    desc: 'Deploying to Vercel, AWS, or containerized environments with clean CI/CD and post-launch support.',
    deliverables: ['Production domain & SSL setup', 'Full GitHub repository handoff', 'Post-launch monitoring support'],
    icon: <FaRocket className="text-rose-400" />
  }
];

const DevelopmentProcess = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22">
      <SectionHeader
        tag="Workflow"
        title="How Products Get Shipped"
        subtitle="Select any phase below to inspect the concrete deliverables, timeline cadence, and engineering outputs."
      />

      <div className="space-y-5">
        {/* Step Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {steps.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={item.step}
                onClick={() => setActiveIndex(idx)}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-primary/12 border-primary/45 shadow-[0_10px_30px_-10px_rgba(var(--primary-rgb),0.35)]'
                    : 'bg-white/[0.02] border-white/[0.08] hover:border-white/20 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between mb-2.5">
                  <span className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded ${
                    isSelected ? 'bg-primary text-[#030712]' : 'bg-white/[0.05] text-slate-400'
                  }`}>
                    {item.step}
                  </span>
                  <span className="text-sm">{item.icon}</span>
                </div>
                <div className={`text-xs sm:text-sm font-bold tracking-tight ${
                  isSelected ? 'text-white' : 'text-slate-300'
                }`}>
                  {item.title}
                </div>
                <div className="text-[10px] font-mono text-slate-500 mt-1">{item.duration}</div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Detail Panel */}
        <AnimatePresence mode="wait">
          <Motion.div
            key={activeStep.step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            <SpotlightCard className="p-6 sm:p-8 rounded-3xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-mono font-semibold text-primary uppercase tracking-wider">
                      Phase {activeStep.step} · {activeStep.duration}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {activeStep.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl">
                    {activeStep.desc}
                  </p>
                </div>

                <div className="lg:col-span-5 p-4 sm:p-5 rounded-2xl bg-[#060913] border border-white/[0.07] space-y-2.5">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    Concrete Deliverables
                  </div>
                  {activeStep.deliverables.map((del) => (
                    <div key={del} className="flex items-center gap-2.5 text-xs text-slate-200">
                      <FaCheckCircle className="text-emerald-400 size-3 flex-shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </Motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default DevelopmentProcess;
