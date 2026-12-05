import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaLayerGroup, FaMobileAlt, FaCheckCircle } from 'react-icons/fa';
import SpotlightCard from './SpotlightCard';

const ProjectCard = ({ project, onSelectCaseStudy, featuredLayout = false }) => {
  const isMobileApp =
    project.category?.toLowerCase().includes('mobile') ||
    project.technologies?.includes('React Native');

  if (featuredLayout) {
    return (
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="md:col-span-2"
      >
        <SpotlightCard className="p-5 sm:p-7 rounded-3xl group border border-primary/20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Browser Chrome Mockup (7 cols) */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#060913]">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06] bg-white/[0.02]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  Flagship Case Study · {project.category}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/15 text-primary">
                  {project.lastUpdated || '2026'}
                </span>
              </div>
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-60 sm:h-72 lg:h-80 object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-transparent pointer-events-none" />
                {project.caseStudy?.results && (
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#050814]/90 border border-emerald-500/25 backdrop-blur-md text-xs font-medium text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                      <span>{project.caseStudy.results}</span>
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Editorial Breakdown (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-primary font-semibold">
                  01 · Featured Architecture
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-primary transition-colors tracking-tight">
                  {project.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="space-y-2">
                {project.features.slice(0, 3).map((feat) => (
                  <div key={feat} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <FaCheckCircle className="text-primary size-3 mt-0.5 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 6).map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.07] text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/[0.07]">
                {onSelectCaseStudy && (
                  <button
                    onClick={() => onSelectCaseStudy(project)}
                    className="btn-primary text-xs py-2.5 px-5"
                  >
                    <FaLayerGroup size={11} />
                    <span>Inspect Case Study</span>
                  </button>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline text-xs py-2.5 px-4"
                  >
                    <FaExternalLinkAlt size={10} />
                    <span>Live</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline text-xs py-2.5 px-4"
                  >
                    <FaGithub size={12} />
                    <span>Code</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </Motion.div>
    );
  }

  return (
    <Motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="h-full"
    >
      <SpotlightCard className="p-5 sm:p-6 flex flex-col justify-between space-y-5 group h-full rounded-3xl">
        <div className="space-y-4">
          {/* Sleek Browser Frame Preview */}
          <div className="rounded-2xl overflow-hidden border border-white/[0.08] bg-[#060913]">
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/[0.06] bg-white/[0.02]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-white/15" />
                <span className="w-2 h-2 rounded-full bg-white/15" />
                <span className="w-2 h-2 rounded-full bg-white/15" />
              </div>
              <span className="text-[10px] font-mono text-slate-400 truncate max-w-[180px]">
                {project.category}
              </span>
              <span className="text-[10px] font-mono text-primary">
                {project.lastUpdated || '2026'}
              </span>
            </div>

            <div className="relative overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 sm:h-52 object-cover group-hover:scale-[1.04] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060913]/80 via-transparent to-transparent pointer-events-none" />
              {project.caseStudy?.results && (
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#050814]/85 border border-white/10 backdrop-blur-md text-[11px] font-medium text-emerald-300 line-clamp-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                    <span className="truncate">{project.caseStudy.results}</span>
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-primary transition-colors tracking-tight">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
              {project.tagline}
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06] space-y-1">
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
              Engineering Solution
            </div>
            <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
              {project.solution}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono font-medium px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.07] text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/[0.07]">
          {onSelectCaseStudy && (
            <button
              onClick={() => onSelectCaseStudy(project)}
              className="btn-primary text-xs py-2.5 px-4 flex-1 justify-center"
            >
              <FaLayerGroup size={11} />
              <span>Case Study</span>
            </button>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline text-xs py-2.5 px-3.5"
              title="Open Live Demo"
            >
              {isMobileApp ? <FaMobileAlt size={12} /> : <FaExternalLinkAlt size={11} />}
              <span>{isMobileApp ? 'App Demo' : 'Live'}</span>
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline text-xs py-2.5 px-3.5"
              title="View Source Code"
            >
              <FaGithub size={13} />
              <span>Code</span>
            </a>
          )}
        </div>
      </SpotlightCard>
    </Motion.div>
  );
};

export default ProjectCard;
