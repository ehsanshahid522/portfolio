import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { FaPaperPlane, FaCheckCircle, FaDollarSign, FaWhatsapp } from 'react-icons/fa';
import SpotlightCard from './common/SpotlightCard';

const budgetOptions = [
  '$100 – $500',
  '$500 – $1,000',
  '$1,000 – $5,000',
  '$5,000+'
];

const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [lastInquiry, setLastInquiry] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '$500 – $1,000',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setLastInquiry({ ...formData });
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({ name: '', email: '', company: '', budget: '$500 – $1,000', message: '' });
  };

  const buildWhatsAppUrl = () => {
    const data = lastInquiry || formData;
    const text = `Hi Ehsan, I'm ${data.name}${data.company ? ` (${data.company})` : ''}. Budget: ${data.budget}. Email: ${data.email}. Project details: ${data.message}`;
    return `https://wa.me/923457124397?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoUrl = () => {
    const data = lastInquiry || formData;
    const subject = `Project Inquiry from ${data.name} (${data.budget})`;
    const body = `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || 'N/A'}\nEstimated Budget: ${data.budget}\n\nProject Details:\n${data.message}`;
    return `mailto:ehsanshahid522@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <SpotlightCard className="p-6 sm:p-8 space-y-6 rounded-3xl">
        <div className="space-y-1.5 border-b border-white/[0.08] pb-4">
          <span className="text-[11px] font-mono uppercase tracking-wider text-primary font-semibold">
            Project Inquiry
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5 tracking-tight">
            <FaPaperPlane className="text-primary size-4" />
            <span>Start a Project</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Share your scope and timeline to receive an architecture plan and estimate within 24 hours.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 sm:p-8 rounded-2xl bg-emerald-500/[0.06] border border-emerald-500/25 text-center space-y-4">
            <FaCheckCircle className="text-emerald-400 text-4xl mx-auto" />
            <div className="space-y-1">
              <h4 className="text-lg font-bold text-white">Proposal Prepared!</h4>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                Thank you, {lastInquiry?.name}. Send it directly via WhatsApp or Email for immediate follow-up.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="btn-primary text-xs px-5 py-2.5"
              >
                <FaWhatsapp size={14} />
                <span>Send via WhatsApp</span>
              </a>
              <a
                href={buildMailtoUrl()}
                className="btn-outline text-xs px-5 py-2.5"
              >
                <span>Open in Email App</span>
              </a>
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-slate-400 hover:text-white underline cursor-pointer px-2 py-1"
              >
                Submit Another
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Alex Johnson"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-field"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Your Email *</label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-field"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">Company / Team (Optional)</label>
                <input
                  type="text"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="input-field"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300 flex items-center gap-1">
                  <FaDollarSign className="text-emerald-400" /> Estimated Budget
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="input-field cursor-pointer"
                >
                  {budgetOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#090d16] text-white">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">Project Overview *</label>
              <textarea
                required
                rows={4}
                placeholder="Describe your product goals, key features, and target launch timeline..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="input-field resize-none"
              />
            </div>

            <button
              type="submit"
              className="btn-primary text-xs sm:text-sm py-3.5 px-7 w-full justify-center gap-2"
            >
              <FaPaperPlane size={12} />
              <span>Send Project Proposal</span>
            </button>
          </form>
        )}
      </SpotlightCard>
    </Motion.div>
  );
};

export default ContactForm;
