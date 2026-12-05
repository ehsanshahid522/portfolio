import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FaEnvelope, FaGithub, FaInstagram, FaLinkedin,
  FaWhatsapp, FaCopy, FaCheckCircle, FaArrowRight
} from 'react-icons/fa';
import PageShell from '../components/PageShell';
import SectionHeader from '../components/common/SectionHeader';
import ContactForm from '../components/ContactForm';
import SpotlightCard from '../components/common/SpotlightCard';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const emailAddress = 'ehsanshahid522@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <PageShell title="Contact">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12">
        <SectionHeader
          tag="Get In Touch"
          title={<>Have a Project in Mind? <br /><span className="gradient-text">Let&apos;s Build It.</span></>}
          subtitle="Tell me about your product goals, and let's discuss how to architect and ship it cleanly."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column */}
          <Motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Direct Channels
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                Reach out directly on WhatsApp for quick turnaround, or email your scope and timeline.
              </p>
            </div>

            {/* WhatsApp Card */}
            <a
              href="https://wa.me/923457124397?text=Hi%20Ehsan,%20I'd%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
              className="block group"
            >
              <SpotlightCard
                spotlightColor="rgba(16, 185, 129, 0.16)"
                className="p-5 flex items-center justify-between border border-emerald-500/25 hover:border-emerald-400/50 rounded-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                    <FaWhatsapp size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                      WhatsApp Direct
                    </h3>
                    <p className="text-xs text-slate-400 font-mono">+92 345 7124397</p>
                  </div>
                </div>
                <span className="btn-primary text-xs py-2 px-3.5">
                  <span>Chat</span>
                  <FaArrowRight size={10} />
                </span>
              </SpotlightCard>
            </a>

            {/* Email Card */}
            <SpotlightCard className="p-5 flex items-center justify-between gap-3 rounded-2xl">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary flex-shrink-0">
                  <FaEnvelope size={18} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-white">Email</h3>
                  <p className="text-xs text-slate-400 font-mono truncate">{emailAddress}</p>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="btn-outline text-xs py-2 px-3 flex-shrink-0"
              >
                {copied ? <><FaCheckCircle className="text-emerald-400" /> Copied</> : <><FaCopy /> Copy</>}
              </button>
            </SpotlightCard>

            {/* Social Profiles */}
            <div className="space-y-3 pt-2">
              <span className="text-[11px] font-mono font-semibold text-slate-400 uppercase tracking-wider block">
                Social & Code Profiles
              </span>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { label: 'LinkedIn', icon: <FaLinkedin size={15} />, url: 'https://www.linkedin.com/in/chehsanshahid' },
                  { label: 'GitHub', icon: <FaGithub size={15} />, url: 'https://github.com/ehsanshahid522' },
                  { label: 'Instagram', icon: <FaInstagram size={15} />, url: 'https://instagram.com/ehsanshahid_397/' }
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline text-xs px-4 py-2.5 rounded-xl"
                  >
                    {s.icon} <span>{s.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </Motion.div>

          {/* Right Column */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </PageShell>
  );
};

export default Contact;
