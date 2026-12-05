import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { FaCalendarAlt, FaCheckCircle, FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import PageShell from '../components/PageShell';
import SectionHeader from '../components/common/SectionHeader';
import SpotlightCard from '../components/common/SpotlightCard';

const topics = [
  'Full Stack MERN Web App',
  'AI / LLM Integration',
  'React Native Mobile App',
  'E-Commerce & Analytics',
  'Technical Consultation',
];

const BookMeeting = () => {
  const [booked, setBooked] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    topic: topics[0],
    details: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.date || !form.time) return;
    setBooked(true);
  };

  const whatsappConfirmUrl = `https://wa.me/923457124397?text=${encodeURIComponent(
    `Hi Ehsan, I'd like to schedule a strategy call.\nName: ${form.name}\nEmail: ${form.email}\nTopic: ${form.topic}\nPreferred Slot: ${form.date} at ${form.time}\nNotes: ${form.details || 'N/A'}`
  )}`;

  const mailtoConfirmUrl = `mailto:ehsanshahid522@gmail.com?subject=${encodeURIComponent(
    `Strategy Call Request: ${form.topic} (${form.date})`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nTopic: ${form.topic}\nDate: ${form.date}\nTime: ${form.time}\n\nDetails:\n${form.details || 'N/A'}`
  )}`;

  return (
    <PageShell title="Book a Strategy Call">
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <SectionHeader
          tag="Schedule"
          title={<>Book a <span className="gradient-text">Strategy Call</span></>}
          subtitle="Pick a date and time to walk through your architecture, product roadmap, or engineering requirements."
          className="mb-10"
        />

        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <SpotlightCard className="p-6 sm:p-8 rounded-3xl">
            {booked ? (
              <div className="p-6 sm:p-8 rounded-2xl bg-emerald-500/[0.06] border border-emerald-500/25 text-center space-y-4">
                <FaCheckCircle className="text-emerald-400 text-4xl mx-auto" />
                <div className="space-y-1.5">
                  <h2 className="text-xl font-bold text-white">Call Slot Ready to Confirm</h2>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {form.topic} · <span className="font-mono text-primary">{form.date}</span> at <span className="font-mono text-primary">{form.time}</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={whatsappConfirmUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary text-xs px-5 py-2.5"
                  >
                    <FaWhatsapp size={14} />
                    <span>Confirm via WhatsApp</span>
                  </a>
                  <a
                    href={mailtoConfirmUrl}
                    className="btn-outline text-xs px-5 py-2.5"
                  >
                    <FaEnvelope size={12} />
                    <span>Confirm via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setBooked(false)}
                    className="text-xs text-slate-400 hover:text-white underline cursor-pointer px-2 py-1"
                  >
                    Edit Time
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 block">Name *</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="input-field"
                      placeholder="Your name"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 block">Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="input-field"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300 block">Discussion Topic</label>
                  <select
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="input-field cursor-pointer"
                  >
                    {topics.map((t) => (
                      <option key={t} value={t} className="bg-[#090d16] text-white">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 block">Preferred Date *</label>
                    <input
                      type="date"
                      required
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 block">Preferred Time *</label>
                    <input
                      type="time"
                      required
                      value={form.time}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300 block">Agenda / Context</label>
                  <textarea
                    rows="4"
                    value={form.details}
                    onChange={(e) => setForm({ ...form, details: e.target.value })}
                    className="input-field resize-none"
                    placeholder="What would you like to discuss?"
                  />
                </div>

                <Motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  className="btn-primary w-full justify-center py-3.5 text-xs sm:text-sm"
                >
                  <span>Schedule Meeting</span>
                  <FaCalendarAlt size={12} />
                </Motion.button>
              </form>
            )}
          </SpotlightCard>
        </Motion.div>
      </section>
    </PageShell>
  );
};

export default BookMeeting;
