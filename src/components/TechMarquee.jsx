import React from 'react';
import {
  FaReact, FaNodeJs, FaPython, FaDocker, FaGitAlt,
  FaDatabase, FaMobileAlt, FaBrain, FaServer
} from 'react-icons/fa';
import { SiNextdotjs, SiTailwindcss, SiMongodb, SiFastapi, SiPytorch } from 'react-icons/si';

const techItems = [
  { name: 'React 19', icon: <FaReact className="text-cyan-400" /> },
  { name: 'Next.js 15', icon: <SiNextdotjs className="text-white" /> },
  { name: 'Node.js', icon: <FaNodeJs className="text-emerald-400" /> },
  { name: 'Express.js', icon: <FaServer className="text-slate-300" /> },
  { name: 'MongoDB', icon: <SiMongodb className="text-emerald-500" /> },
  { name: 'React Native', icon: <FaMobileAlt className="text-sky-400" /> },
  { name: 'FastAPI', icon: <SiFastapi className="text-teal-400" /> },
  { name: 'PyTorch', icon: <SiPytorch className="text-orange-400" /> },
  { name: 'Python', icon: <FaPython className="text-blue-400" /> },
  { name: 'Tailwind CSS', icon: <SiTailwindcss className="text-cyan-300" /> },
  { name: 'AI Agents', icon: <FaBrain className="text-pink-400" /> },
  { name: 'PostgreSQL', icon: <FaDatabase className="text-indigo-400" /> },
  { name: 'Docker', icon: <FaDocker className="text-sky-400" /> },
  { name: 'Git', icon: <FaGitAlt className="text-orange-500" /> },
];

const TechMarquee = () => {
  const repeated = [...techItems, ...techItems];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.015] py-4 overflow-hidden marquee-mask">
        <div className="marquee-track flex items-center gap-3">
          {repeated.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-slate-950/60 border border-white/[0.07] text-xs font-medium text-slate-300 whitespace-nowrap"
            >
              <span className="text-sm">{item.icon}</span>
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechMarquee;

