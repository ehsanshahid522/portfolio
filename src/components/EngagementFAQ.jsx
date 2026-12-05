import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaCheckCircle, FaClock, FaRocket, FaHandshake } from 'react-icons/fa';
import SectionHeader from './common/SectionHeader';
import SpotlightCard from './common/SpotlightCard';

const engagementModels = [
  {
    icon: <FaRocket className="text-primary" />,
    title: 'Fixed-Scope MVP',
    badge: '1–4 Weeks',
    desc: 'Ideal for founders launching a SaaS platform, business website, or AI prototype with defined deliverables.',
    points: ['Clear upfront scope & milestone pricing', 'Weekly live staging previews', 'Full GitHub source ownership'],
  },
  {
    icon: <FaClock className="text-emerald-400" />,
    title: 'Dedicated Engineering',
    badge: 'Retainer / Contract',
    desc: 'Ongoing full-stack feature velocity, performance tuning, and AI integration alongside your existing team.',
    points: ['Direct Slack / WhatsApp syncs', 'Rapid PRs & architectural reviews', 'Flexible weekly sprint capacity'],
  },
  {
    icon: <FaHandshake className="text-cyan-400" />,
    title: 'Full-Time Software Role',
    badge: 'Remote / Hybrid',
    desc: 'Open to full-time Software Engineer positions building scalable React, Node.js, and AI-powered products.',
    points: ['BS Software Engineering (UCP 2026)', 'End-to-end frontend & backend ownership', 'Strong CS & system design fundamentals'],
  },
];

const faqs = [
  {
    q: 'How quickly can we start a new project?',
    a: 'Typically within 24–48 hours after our discovery call. We align on scope, milestones, and technical architecture first so development starts smoothly.'
  },
  {
    q: 'Do I get full ownership of the source code and deployments?',
    a: 'Yes. Every project is delivered cleanly via GitHub with documentation, environment setup guides, and production deployment on your preferred cloud (Vercel, AWS, or VPS).'
  },
  {
    q: 'Can you integrate AI features into an existing MERN or web app?',
    a: 'Yes. I build isolated FastAPI Python microservices or direct OpenAI / Gemini / LangChain API layers that plug cleanly into existing React or Node.js backends.'
  },
  {
    q: 'What does post-launch support look like?',
    a: 'Every shipped build includes a post-launch stabilization window for bug fixes, performance monitoring, and smooth handoff to your internal team.'
  },
];

const EngagementFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22 space-y-16">
      <div>
        <SectionHeader
          tag="Collaboration"
          title="Engagement Models"
          subtitle="Flexible ways to partner—whether you are shipping a v1 product, scaling an engineering team, or hiring full-time."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {engagementModels.map((model, idx) => (
            <Motion.div
              key={model.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07, duration: 0.45 }}
            >
              <SpotlightCard className="p-6 h-full flex flex-col justify-between space-y-5 rounded-3xl">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-base">
                      {model.icon}
                    </div>
                    <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary">
                      {model.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight">{model.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{model.desc}</p>
                </div>

                <div className="space-y-2 pt-3 border-t border-white/[0.07]">
                  {model.points.map((pt) => (
                    <div key={pt} className="flex items-center gap-2 text-xs text-slate-300">
                      <FaCheckCircle className="text-emerald-400 size-3 flex-shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </SpotlightCard>
            </Motion.div>
          ))}
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-widest text-primary">
            FAQ
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Common Questions
          </h3>
        </div>

        <div className="space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] overflow-hidden transition-colors hover:border-white/[0.14]"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-xs sm:text-sm font-semibold text-white">{item.q}</span>
                  <FaChevronDown
                    size={12}
                    className={`text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-primary' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <Motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-4 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-white/[0.05] pt-3">
                        {item.a}
                      </div>
                    </Motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default EngagementFAQ;

