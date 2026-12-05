import React, { useEffect } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  FaTimes, FaExternalLinkAlt, FaGithub, FaCheckCircle,
  FaExclamationTriangle, FaLightbulb, FaLayerGroup, FaTrophy, FaWhatsapp, FaArrowRight
} from 'react-icons/fa';

const ProjectCaseStudyModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const caseStudy = project.caseStudy || {};

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-md"
      >
        <Motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#080c17] border border-white/12 rounded-3xl shadow-[0_32px_100px_rgba(0,0,0,0.85)] p-6 sm:p-8 space-y-7 text-slate-200"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] text-slate-400 hover:text-white transition-colors border border-white/10 z-10 cursor-pointer"
            aria-label="Close Modal"
          >
            <FaTimes size={15} />
          </button>

          {/* Header */}
          <div className="space-y-4 border-b border-white/[0.08] pb-6 pr-10">
            <span className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary uppercase tracking-wider">
              Case Study · {project.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              {project.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary text-xs px-4 py-2.5"
                >
                  <span>Live Deployment</span>
                  <FaExternalLinkAlt size={10} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline text-xs px-4 py-2.5"
                >
                  <FaGithub size={13} />
                  <span>Source Code</span>
                </a>
              )}
            </div>
          </div>

          {/* Preview Banner */}
          {project.image && (
            <div className="rounded-2xl overflow-hidden border border-white/[0.08] bg-black/40">
              <img
                src={project.image}
                alt={project.title}
                className="w-full max-h-72 object-cover"
              />
            </div>
          )}

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-rose-500/[0.05] border border-rose-500/20 space-y-2">
              <div className="flex items-center gap-2 text-rose-400 font-semibold text-xs font-mono uppercase tracking-wider">
                <FaExclamationTriangle size={12} />
                <span>01 · Problem</span>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {caseStudy.problem || project.problem}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-500/[0.05] border border-emerald-500/20 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs font-mono uppercase tracking-wider">
                <FaLightbulb size={12} />
                <span>02 · Solution</span>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {caseStudy.solution || project.solution}
              </p>
            </div>
          </div>

          {/* Key Features */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-cyan-400 font-semibold text-xs font-mono uppercase tracking-wider">
              <FaCheckCircle size={12} />
              <span>03 · Key Capabilities Delivered</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.07] flex items-start gap-3 text-xs sm:text-sm text-slate-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Connected System Architecture Pipeline */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary font-semibold text-xs font-mono uppercase tracking-wider">
              <FaLayerGroup size={12} />
              <span>04 · System Architecture Data Flow</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-mono font-medium rounded-lg bg-primary/10 border border-primary/20 text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>

            {caseStudy.architecture && caseStudy.architecture.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {caseStudy.architecture.map((arch, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#060913] border border-white/[0.08] space-y-2 relative"
                  >
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="inline-flex items-center gap-1.5 text-primary font-semibold">
                        <span className="w-5 h-5 rounded-md bg-primary/15 border border-primary/30 flex items-center justify-center text-[10px]">
                          0{idx + 1}
                        </span>
                        <span>{arch.stage}</span>
                      </span>
                      <span className="text-slate-400 flex items-center gap-1">
                        {arch.tech}
                        {idx < caseStudy.architecture.length - 1 && (
                          <FaArrowRight className="text-[9px] text-slate-500 hidden sm:inline ml-1" />
                        )}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{arch.desc}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Challenges & Impact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {caseStudy.challenges && (
              <div className="p-5 rounded-2xl bg-amber-500/[0.05] border border-amber-500/20 space-y-2">
                <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs font-mono uppercase tracking-wider">
                  <FaExclamationTriangle size={12} />
                  <span>05 · Technical Challenge</span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {caseStudy.challenges}
                </p>
              </div>
            )}

            {caseStudy.results && (
              <div className="p-5 rounded-2xl bg-primary/[0.08] border border-primary/25 space-y-2">
                <div className="flex items-center gap-2 text-primary font-semibold text-xs font-mono uppercase tracking-wider">
                  <FaTrophy size={12} />
                  <span>06 · Measurable Impact</span>
                </div>
                <p className="text-white font-medium text-xs sm:text-sm leading-relaxed">
                  {caseStudy.results}
                </p>
              </div>
            )}
          </div>

          {/* Footer CTA */}
          <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-400">
              Want a system architected with this level of precision?
            </div>
            <a
              href="https://wa.me/923457124397?text=Hi%20Ehsan,%20I%20saw%20your%20project%20case%20study%20and%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
              className="btn-primary text-xs px-5 py-2.5"
            >
              <FaWhatsapp size={14} />
              <span>Discuss Your Project</span>
            </a>
          </div>
        </Motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProjectCaseStudyModal;
