import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FaBolt, FaMobileAlt, FaComments, FaRocket, FaBullseye } from 'react-icons/fa';
import SectionHeader from './common/SectionHeader';
import SpotlightCard from './common/SpotlightCard';

const valuePoints = [
  {
    icon: <FaBolt className="text-amber-400 size-5" />,
    tag: 'Performance',
    title: 'Modern Stack & Sub-Second Speed',
    description: 'Built with React, Next.js, Node.js, and FastAPI architectures engineered for fast load times and snappy interactions.',
    span: 'lg:col-span-2',
  },
  {
    icon: <FaMobileAlt className="text-cyan-400 size-5" />,
    tag: 'Responsive',
    title: 'Precision Across Every Viewport',
    description: 'Fluid layouts crafted to feel native on mobile phones, tablets, laptops, and ultra-wide displays.',
    span: '',
  },
  {
    icon: <FaComments className="text-purple-400 size-5" />,
    tag: 'Transparency',
    title: 'Clear Communication & Milestones',
    description: 'Frequent preview builds, transparent progress tracking, and rapid turnaround without guesswork.',
    span: '',
  },
  {
    icon: <FaRocket className="text-emerald-400 size-5" />,
    tag: 'Maintainability',
    title: 'Clean, Production-Grade Code',
    description: 'Modular architecture, readable conventions, and scalable patterns ready for future team growth.',
    span: '',
  },
  {
    icon: <FaBullseye className="text-rose-400 size-5" />,
    tag: 'Outcomes',
    title: 'Product-First Engineering',
    description: 'Focused on solving real business bottlenecks and driving measurable conversion—not just shipping code.',
    span: '',
  },
];

const WhyWorkWithMe = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22 relative">
      <SectionHeader
        tag="Engineering Standards"
        title="Built Like a Product Team"
        subtitle="You get the execution speed of an independent engineer with the architectural rigor of a top software company."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {valuePoints.map((item, idx) => (
          <Motion.div
            key={item.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06, duration: 0.45 }}
            className={item.span}
          >
            <SpotlightCard className="p-6 sm:p-7 space-y-4 h-full group rounded-3xl">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:scale-105 transition-transform">
                  {item.icon}
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.07] text-slate-400">
                  {item.tag}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-primary transition-colors tracking-tight">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </SpotlightCard>
          </Motion.div>
        ))}
      </div>
    </section>
  );
};

export default WhyWorkWithMe;
