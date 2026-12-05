import React, { useState, lazy, Suspense } from 'react';
import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FaArrowRight, FaReact, FaNodeJs, FaBrain,
  FaMobileAlt, FaWhatsapp, FaDownload, FaServer, FaDatabase, FaPalette
} from 'react-icons/fa';
import PageShell from '../components/PageShell';
import SectionHeader from '../components/common/SectionHeader';
import SocialLinks from '../components/common/SocialLinks';
import ProjectCard from '../components/common/ProjectCard';
import ServiceCard from '../components/common/ServiceCard';
import SpotlightCard from '../components/common/SpotlightCard';
import HeroShowcase from '../components/HeroShowcase';
import TechMarquee from '../components/TechMarquee';
import CurrentlyBuilding from '../components/CurrentlyBuilding';
import DevelopmentProcess from '../components/DevelopmentProcess';
import WhyWorkWithMe from '../components/WhyWorkWithMe';
import EngagementFAQ from '../components/EngagementFAQ';
import FreeConsultationBanner from '../components/FreeConsultationBanner';
import ContactForm from '../components/ContactForm';
import GitHubOverview from '../components/GitHubOverview';
import Achievements from '../components/Achievements';
import Certifications from '../components/Certifications';
import Stats from '../components/Stats';
import skillCategories from '../data/skills';
import services from '../data/services';
import projects from '../data/projects';
import { fadeUp, scaleIn, staggerContainer } from '../lib/motion';

const ProjectCaseStudyModal = lazy(() => import('../components/ProjectCaseStudyModal'));

const skillIconMap = {
  frontend: <FaPalette className="text-cyan-400" />,
  backend: <FaServer className="text-emerald-400" />,
  database: <FaDatabase className="text-indigo-400" />,
  ai: <FaBrain className="text-pink-400" />,
};

const Home = () => {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <PageShell>
      {/* 1. HERO SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:pt-20 sm:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative */}
          <Motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-6 text-center lg:text-left relative z-10"
          >
            <Motion.div
              variants={fadeUp}
              custom={0.04}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-xs font-medium text-slate-300 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>Available for Freelance Projects & Full-Stack Roles</span>
            </Motion.div>

            <Motion.div variants={fadeUp} custom={0.1} className="space-y-3">
              <p className="text-xs sm:text-sm font-mono uppercase tracking-widest text-primary font-semibold">
                Ehsan Shahid · Software Engineer
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[-0.035em] text-white leading-[1.08]">
                Engineering Scalable{' '}
                <span className="gradient-text">Web, Mobile & AI</span> Products.
              </h1>
            </Motion.div>

            <Motion.p
              variants={fadeUp}
              custom={0.18}
              className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Full Stack Developer specializing in MERN Stack, React Native, and FastAPI AI systems. I partner with founders and engineering teams to ship fast, resilient, production-grade software.
            </Motion.p>

            {/* Core Stack Pills */}
            <Motion.div
              variants={fadeUp}
              custom={0.22}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2"
            >
              <span className="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-cyan-300 text-xs font-medium flex items-center gap-1.5">
                <FaReact /> React & Next.js
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-emerald-300 text-xs font-medium flex items-center gap-1.5">
                <FaNodeJs /> Node.js & MERN
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-purple-300 text-xs font-medium flex items-center gap-1.5">
                <FaMobileAlt /> React Native
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-pink-300 text-xs font-medium flex items-center gap-1.5">
                <FaBrain /> PyTorch & AI APIs
              </span>
            </Motion.div>

            {/* Primary Actions */}
            <Motion.div
              variants={fadeUp}
              custom={0.26}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1"
            >
              <Link to="/projects" className="btn-primary text-xs sm:text-sm py-3 px-6">
                <span>Explore Projects</span>
                <FaArrowRight size={11} />
              </Link>

              <a
                href="/Ehsan_Shahid_Software_Engineer_Resume.pdf"
                download="Ehsan_Shahid_Software_Engineer_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn-outline text-xs sm:text-sm py-3 px-5"
              >
                <FaDownload size={12} className="text-primary" />
                <span>Download CV</span>
              </a>

              <a
                href="https://wa.me/923457124397?text=Hi%20Ehsan,%20I'd%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noreferrer"
                className="btn-outline text-xs sm:text-sm py-3 px-5 border-emerald-500/30 text-emerald-400 hover:border-emerald-400/60"
              >
                <FaWhatsapp size={14} />
                <span>Let&apos;s Talk</span>
              </a>
            </Motion.div>

            <Motion.div variants={fadeUp} custom={0.3} className="pt-1">
              <SocialLinks className="flex items-center justify-center lg:justify-start gap-3" />
            </Motion.div>
          </Motion.div>

          {/* Right Interactive Profile & Architecture Console */}
          <Motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            custom={0.18}
            className="lg:col-span-5 order-first lg:order-last"
          >
            <HeroShowcase />
          </Motion.div>
        </div>
      </section>

      {/* 2. TECH MARQUEE */}
      <TechMarquee />

      {/* 3. ARCHITECTURAL METRICS BAR */}
      <Stats />

      <div className="section-divider max-w-6xl mx-auto" />

      {/* 4. FEATURED PROJECTS SHOWCASE (1 Flagship Horizontal + 2 Grid) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22">
        <SectionHeader
          tag="Selected Work"
          title="Featured Projects & Case Studies"
          subtitle="Production web applications, revenue dashboards, and applied AI systems built with end-to-end ownership."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {featuredProjects.map((proj, idx) => (
            <ProjectCard
              key={proj.id}
              project={proj}
              featuredLayout={idx === 0}
              onSelectCaseStudy={setSelectedCaseStudy}
            />
          ))}
        </div>

        <div className="text-center pt-10">
          <Link to="/projects" className="btn-outline text-xs sm:text-sm py-3 px-7">
            <span>View All Projects & Case Studies</span>
            <FaArrowRight size={11} />
          </Link>
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* 5. ACTIVE ROADMAP */}
      <CurrentlyBuilding />

      {/* 6. CLIENT SERVICES SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22">
        <SectionHeader
          tag="Capabilities"
          title="What I Build For Teams"
          subtitle="End-to-end engineering services tailored to take your product from concept to high-converting production."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv, idx) => (
            <ServiceCard key={srv.id} service={srv} index={idx} isServicePage={false} />
          ))}
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* 7. INTERACTIVE DEVELOPMENT PROCESS */}
      <DevelopmentProcess />

      <div className="section-divider max-w-6xl mx-auto" />

      {/* 8. ENGINEERING STANDARDS BENTO */}
      <WhyWorkWithMe />

      <div className="section-divider max-w-6xl mx-auto" />

      {/* 9. TECHNICAL STACK BENTO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22">
        <SectionHeader
          tag="Technical Stack"
          title="Core Stack & Infrastructure"
          subtitle="Battle-tested frameworks, backend runtimes, databases, and AI tooling used across shipped applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, idx) => (
            <Motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07, duration: 0.45 }}
            >
              <SpotlightCard className="p-6 sm:p-7 h-full space-y-4 group rounded-3xl">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                  <div className="flex items-center gap-3">
                    <span className="text-lg w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                      {skillIconMap[cat.id] || cat.icon}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-primary transition-colors tracking-tight">
                      {cat.title}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono font-semibold bg-primary/10 text-primary px-2.5 py-1 rounded-md border border-primary/20">
                    {cat.skills.length} Tools
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{cat.description}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="text-xs font-medium px-3 py-1.5 rounded-xl bg-white/[0.03] border border-white/[0.07] text-slate-200 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: skill.color }} />
                      {skill.name}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Motion.div>
          ))}
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* 10. ENGAGEMENT MODELS & FAQ */}
      <EngagementFAQ />

      <div className="section-divider max-w-6xl mx-auto" />

      {/* 11. ACHIEVEMENTS & MILESTONES */}
      <Achievements />

      <div className="section-divider max-w-6xl mx-auto" />

      {/* 12. GITHUB INTEGRATION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <SectionHeader
          tag="Open Source"
          title="GitHub Activity & Repositories"
          subtitle="Live repository metrics, commit history, and open-source engineering artifacts."
          className="mb-10"
        />
        <GitHubOverview />
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* 13. CERTIFICATIONS */}
      <Certifications />

      {/* 14. FINAL CTA BANNER */}
      <FreeConsultationBanner />

      {/* 15. CONTACT FORM SECTION */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-12">
        <ContactForm />
      </section>

      {/* CASE STUDY MODAL */}
      {selectedCaseStudy && (
        <Suspense fallback={null}>
          <ProjectCaseStudyModal
            project={selectedCaseStudy}
            onClose={() => setSelectedCaseStudy(null)}
          />
        </Suspense>
      )}
    </PageShell>
  );
};

export default Home;
