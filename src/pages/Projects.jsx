import React, { useState } from 'react';
import PageShell from '../components/PageShell';
import SectionHeader from '../components/common/SectionHeader';
import ProjectCard from '../components/common/ProjectCard';
import projects from '../data/projects';
import ProjectCaseStudyModal from '../components/ProjectCaseStudyModal';
import FreeConsultationBanner from '../components/FreeConsultationBanner';

const categories = ['All', 'Web Apps', 'Mobile Apps', 'AI Projects'];

const filterMapping = {
  'All': () => true,
  'Web Apps': (p) => p.category.includes('Full Stack') || p.category.includes('Web Application'),
  'Mobile Apps': (p) => p.category.includes('Mobile') || p.technologies.includes('React Native'),
  'AI Projects': (p) => p.category.includes('AI') || p.technologies.includes('PyTorch') || p.technologies.includes('YOLOv8')
};

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);

  const filteredProjects = projects.filter(filterMapping[selectedCategory] || (() => true));

  return (
    <PageShell title="Projects & Case Studies">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12">
        <SectionHeader
          tag="Selected Work"
          title={<>Projects & <span className="gradient-text">Case Studies</span></>}
          subtitle="Production full-stack web applications, revenue dashboards, and applied AI systems with detailed architectural breakdowns."
          className="mb-8"
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                selectedCategory === cat
                  ? 'bg-primary border-primary/50 text-[#030712] shadow-lg'
                  : 'bg-white/[0.03] border-white/[0.08] text-slate-400 hover:border-white/20 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {filteredProjects.map((proj) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              onSelectCaseStudy={setSelectedCaseStudy}
            />
          ))}
        </div>
      </section>

      <FreeConsultationBanner />

      {selectedCaseStudy && (
        <ProjectCaseStudyModal
          project={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
        />
      )}
    </PageShell>
  );
};

export default Projects;
