import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FaAward, FaBrain, FaMobileAlt, FaGlobe, FaDesktop } from 'react-icons/fa';
import achievements from '../data/achievements';
import SectionHeader from './common/SectionHeader';
import SpotlightCard from './common/SpotlightCard';

const achievementIcons = {
  1: <FaAward className="text-amber-400" />,
  2: <FaBrain className="text-pink-400" />,
  3: <FaMobileAlt className="text-cyan-400" />,
  4: <FaGlobe className="text-emerald-400" />,
  5: <FaDesktop className="text-primary" />,
};

const Achievements = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <SectionHeader
        tag="Milestones"
        title="Key Achievements & Highlights"
        subtitle="Proven delivery across full-stack web engineering, applied AI inference, and cross-platform mobile systems."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {achievements.map((item, idx) => (
          <Motion.div
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.07, duration: 0.45 }}
            className="h-full"
          >
            <SpotlightCard className="p-6 flex flex-col justify-between group h-full rounded-3xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xl w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:scale-105 transition-transform">
                    {achievementIcons[item.id] || item.icon}
                  </span>
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider bg-primary/10 text-primary px-2.5 py-1 rounded-full border border-primary/20">
                    {item.tag}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-slate-400 block mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-primary transition-colors tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-2">
                    {item.description}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </Motion.div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
