import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaDatabase,
  FaAndroid, FaGitAlt, FaGithub, FaCode, FaComments, FaTasks,
  FaBriefcase, FaGraduationCap, FaLaptopCode, FaStar, FaPython,
  FaServer, FaBrain, FaMicrochip, FaChartLine, FaTerminal, FaMobileAlt, FaBullseye
} from 'react-icons/fa';
import PageShell from '../components/PageShell';
import SectionHeader from '../components/common/SectionHeader';
import SpotlightCard from '../components/common/SpotlightCard';
import { fadeUp } from '../lib/motion';

const skillsData = [
  { name: 'React 18', category: 'Frontend', icon: <FaReact className="text-cyan-400" /> },
  { name: 'Next.js', category: 'Frontend', icon: <FaLaptopCode className="text-slate-200" /> },
  { name: 'JavaScript (ES6+)', category: 'Frontend', icon: <FaJs className="text-yellow-400" /> },
  { name: 'HTML5', category: 'Frontend', icon: <FaHtml5 className="text-orange-500" /> },
  { name: 'CSS3', category: 'Frontend', icon: <FaCss3Alt className="text-blue-500" /> },
  { name: 'Tailwind CSS', category: 'Frontend', icon: <FaCss3Alt className="text-sky-400" /> },
  { name: 'Redux Toolkit', category: 'Frontend', icon: <FaTasks className="text-purple-500" /> },
  { name: 'Node.js', category: 'Backend', icon: <FaNodeJs className="text-green-500" /> },
  { name: 'Express.js', category: 'Backend', icon: <FaServer className="text-slate-400" /> },
  { name: 'JWT Auth', category: 'Backend', icon: <FaCode className="text-red-400" /> },
  { name: 'REST APIs', category: 'Backend', icon: <FaServer className="text-sky-400" /> },
  { name: 'Socket.io', category: 'Backend', icon: <FaComments className="text-blue-400" /> },
  { name: 'FastAPI', category: 'Backend', icon: <FaServer className="text-emerald-400" /> },
  { name: 'MongoDB', category: 'Database', icon: <FaDatabase className="text-green-600" /> },
  { name: 'Mongoose ODM', category: 'Database', icon: <FaCode className="text-orange-400" /> },
  { name: 'MySQL', category: 'Database', icon: <FaDatabase className="text-blue-600" /> },
  { name: 'Firebase', category: 'Database', icon: <FaCode className="text-amber-500" /> },
  { name: 'React Native', category: 'Mobile', icon: <FaMobileAlt className="text-cyan-400" /> },
  { name: 'Expo SDK', category: 'Mobile', icon: <FaMobileAlt className="text-slate-200" /> },
  { name: 'Android Java', category: 'Mobile', icon: <FaAndroid className="text-green-400" /> },
  { name: 'Python', category: 'AI & ML', icon: <FaPython className="text-blue-500" /> },
  { name: 'PyTorch (CNN)', category: 'AI & ML', icon: <FaBrain className="text-orange-500" /> },
  { name: 'OpenCV / YOLOv8', category: 'AI & ML', icon: <FaMicrochip className="text-emerald-400" /> },
  { name: 'Scikit-Learn', category: 'AI & ML', icon: <FaChartLine className="text-amber-400" /> },
  { name: 'Git', category: 'Tools', icon: <FaGitAlt className="text-orange-600" /> },
  { name: 'GitHub', category: 'Tools', icon: <FaGithub className="text-white" /> },
  { name: 'Postman', category: 'Tools', icon: <FaTerminal className="text-orange-500" /> },
  { name: 'VS Code', category: 'Tools', icon: <FaCode className="text-blue-500" /> },
];

const categories = ['All', 'Frontend', 'Backend', 'Database', 'Mobile', 'AI & ML', 'Tools'];

const timelineNodes = [
  {
    year: '2024',
    title: 'Software Engineering Foundation',
    subtitle: 'University of Central Punjab (UCP)',
    desc: 'Built deep foundations in computer science, object-oriented architecture, algorithms, and relational database design.',
    icon: <FaGraduationCap className="text-cyan-400" />,
    badge: 'Foundation'
  },
  {
    year: '2025',
    title: 'Full Stack MERN Engineering',
    subtitle: 'Production Web Platforms',
    desc: 'Engineered scalable full-stack web apps like Snapstrom with role-based JWT auth, REST APIs, and MongoDB indexing.',
    icon: <FaLaptopCode className="text-emerald-400" />,
    badge: 'Full Stack'
  },
  {
    year: '2026',
    title: 'Applied AI & Microservice Systems',
    subtitle: 'AI Telemedicine & SaaS Analytics',
    desc: 'Shipped Skinzy PyTorch CNN diagnostic pipelines via FastAPI microservices and real-time analytics dashboards.',
    icon: <FaBrain className="text-pink-400" />,
    badge: 'AI & MERN'
  },
  {
    year: 'Now',
    title: 'Available for Freelance & Engineering Roles',
    subtitle: 'Full Stack & AI Developer',
    desc: 'Partnering with startups and teams to build high-converting websites, scalable SaaS apps, and AI-powered products.',
    icon: <FaBriefcase className="text-amber-400" />,
    badge: 'Open for Work'
  }
];

const About = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills = activeCategory === 'All'
    ? skillsData
    : skillsData.filter((s) => s.category === activeCategory);

  return (
    <PageShell title="About">
      {/* 1. STORYTELLING INTRO */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <Motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex-shrink-0 w-64 h-64 sm:w-80 sm:h-80 lg:w-[22rem] lg:h-[22rem]"
        >
          <div className="hero-photo-shell w-full h-full p-2.5 sm:p-3">
            <img
              src="/IMG_8341.jpg"
              alt="Ehsan Shahid"
              className="w-full h-full object-cover rounded-[22px] border border-white/10"
            />
          </div>

          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[#070b14]/95 border border-primary/30 backdrop-blur-md rounded-full shadow-lg text-[11px] font-mono font-semibold text-primary flex items-center gap-1.5 whitespace-nowrap"
          >
            <FaStar size={10} />
            <span>UCP Software Engineering Graduate</span>
          </Motion.div>
        </Motion.div>

        <div className="flex-1 space-y-6 text-center lg:text-left">
          <Motion.span
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="badge badge-premium uppercase font-mono"
          >
            About Me
          </Motion.span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.12] tracking-tight text-white">
            Full Stack MERN & <span className="gradient-text">AI Developer</span>
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
            I&apos;m a Software Engineer focused on turning ambitious ideas into fast, resilient, production-ready products. From modern business platforms to MERN SaaS systems and FastAPI AI inference engines, I build software with clean architecture and measurable user impact.
          </p>

          <div className="space-y-2.5 pt-1 text-center lg:text-left">
            <span className="text-[11px] font-mono font-semibold text-slate-400 uppercase tracking-wider block">
              Core Engineering Focus
            </span>
            <div className="flex flex-wrap justify-center lg:justify-start gap-2.5">
              {['Web Development', 'Full Stack Applications', 'AI Integration'].map((focus) => (
                <span
                  key={focus}
                  className="text-xs font-semibold px-3.5 py-2 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center gap-2"
                >
                  <FaBullseye size={11} /> {focus}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* 2. JOURNEY TIMELINE */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-22">
        <SectionHeader
          tag="Progression"
          title="Engineering Journey"
          subtitle="How I evolved from foundational software engineering into full-stack MERN & applied AI systems."
        />

        <div className="relative border-l border-white/[0.1] pl-6 sm:pl-10 ml-4 space-y-10">
          {timelineNodes.map((node, i) => (
            <Motion.div
              key={node.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="relative"
            >
              <div className="absolute -left-[43px] sm:-left-[59px] top-1.5 w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#070b14] border border-primary/35 flex items-center justify-center text-sm shadow-lg">
                {node.icon}
              </div>

              <SpotlightCard className="p-5 sm:p-6 space-y-2.5 rounded-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-md border border-primary/20">
                    {node.year}
                  </span>
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-400 bg-white/[0.04] px-2.5 py-1 rounded-md border border-white/[0.06]">
                    {node.badge}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">{node.title}</h3>
                <span className="inline-block text-xs font-medium text-primary/90">{node.subtitle}</span>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{node.desc}</p>
              </SpotlightCard>
            </Motion.div>
          ))}
        </div>
      </section>

      <div className="section-divider max-w-6xl mx-auto" />

      {/* 3. SKILLS SHOWCASE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22">
        <SectionHeader
          tag="Technical Stack"
          title="Skills & Technologies"
          subtitle="Categorized technical stack applied across shipped web, mobile, and AI applications."
        />

        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                activeCategory === cat
                  ? 'bg-primary border-primary/50 text-[#030712] shadow-lg'
                  : 'bg-white/[0.03] border-white/[0.08] text-slate-400 hover:border-white/20 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <Motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((s, idx) => (
              <Motion.div
                key={s.name}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{ duration: 0.22, delay: idx * 0.015 }}
              >
                <SpotlightCard className="p-3.5 flex items-center gap-3 cursor-default rounded-xl">
                  <div className="text-xl flex-shrink-0 w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center">
                    {s.icon}
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-slate-200 truncate">{s.name}</span>
                </SpotlightCard>
              </Motion.div>
            ))}
          </AnimatePresence>
        </Motion.div>
      </section>
    </PageShell>
  );
};

export default About;
