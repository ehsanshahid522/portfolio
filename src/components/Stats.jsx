import React from 'react';
import { motion as Motion } from 'framer-motion';

const statsData = [
  { value: '04+', label: 'Production Systems', sub: 'Web, Mobile & AI Platforms' },
  { value: '20+', label: 'Core Technologies', sub: 'MERN, FastAPI & PyTorch' },
  { value: '500+', label: 'Git Commits', sub: 'Consistent Shipping Velocity' },
  { value: '<500ms', label: 'Inference Latency', sub: 'Optimized API Pipelines' },
];

const Stats = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <Motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="rounded-2xl border border-white/[0.08] bg-white/[0.015] backdrop-blur-xl overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
          {statsData.map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-5 sm:p-7 transition-colors hover:bg-white/[0.025] group ${
                idx % 2 === 1 ? 'border-l border-white/[0.08] lg:border-l-0' : ''
              }`}
            >
              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-white tracking-tight group-hover:text-primary transition-colors">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-200 mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </Motion.div>
    </section>
  );
};

export default Stats;
