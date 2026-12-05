import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FaReact, FaBrain, FaRocket, FaArrowRight, FaTerminal } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import SpotlightCard from './common/SpotlightCard';

const CurrentlyBuilding = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <Motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <SpotlightCard
          spotlightColor="rgba(var(--accent-rgb), 0.14)"
          className="p-6 sm:p-8 border border-primary/25 rounded-3xl"
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-[11px] font-mono font-semibold uppercase tracking-wider">
                <FaTerminal size={10} />
                <span>Active Roadmap · 2026</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Architecting AI Microservices & Next.js 15 Production Systems
              </h3>

              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Engineering low-latency FastAPI inference pipelines, optimizing real-time MERN state caching, and shipping modular SaaS architectures.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-cyan-300 flex items-center gap-1.5">
                  <FaReact size={11} /> Next.js 15
                </span>
                <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-emerald-300 flex items-center gap-1.5">
                  <FaBrain size={11} /> AI Agents & FastAPI
                </span>
                <span className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-purple-300 flex items-center gap-1.5">
                  <FaRocket size={11} /> Scalable MERN Systems
                </span>
              </div>
            </div>

            <div className="flex-shrink-0 w-full lg:w-auto">
              <Link
                to="/projects"
                className="btn-outline text-xs sm:text-sm py-3 px-6 w-full lg:w-auto justify-center"
              >
                <span>Explore Shipped Work</span>
                <FaArrowRight size={11} />
              </Link>
            </div>
          </div>
        </SpotlightCard>
      </Motion.div>
    </section>
  );
};

export default CurrentlyBuilding;
