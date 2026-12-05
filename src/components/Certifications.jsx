import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FaGraduationCap, FaReact, FaBrain, FaMobileAlt, FaCheckCircle, FaAward } from 'react-icons/fa';
import certifications from '../data/certifications';
import SectionHeader from './common/SectionHeader';
import SpotlightCard from './common/SpotlightCard';

const iconMap = {
  FaGraduationCap: <FaGraduationCap className="text-cyan-400" />,
  FaReact: <FaReact className="text-cyan-400" />,
  FaBrain: <FaBrain className="text-pink-400" />,
  FaMobileAlt: <FaMobileAlt className="text-emerald-400" />
};

const Certifications = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
      <SectionHeader
        tag="Credentials"
        title="Education & Certifications"
        subtitle="Academic foundation paired with specialized full-stack, mobile, and deep learning credentials."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {certifications.map((item, idx) => (
          <Motion.div
            key={item.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.07, duration: 0.45 }}
            className="h-full"
          >
            <SpotlightCard className="p-6 flex flex-col justify-between space-y-4 group h-full rounded-3xl">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-105 transition-transform">
                  {iconMap[item.icon] || <FaAward className="text-primary" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-mono text-primary font-semibold">{item.date}</span>
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/20 inline-flex items-center gap-1">
                      <FaCheckCircle size={9} /> {item.badge}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white mt-1.5 group-hover:text-primary transition-colors tracking-tight">
                    {item.title}
                  </h3>
                  <span className="text-xs text-slate-400 font-medium block mt-0.5">{item.issuer}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-white/[0.07] pt-3.5">
                {item.description}
              </p>
            </SpotlightCard>
          </Motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
