import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Github, Linkedin, FileText, Mail, Phone, MapPin, CheckCircle, Compass } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../data/portfolioData';
import { TiltSpotlightCard } from './ui/TiltSpotlightCard';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Epilogue & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-400/30 text-xs font-mono text-cyan-300">
                <Compass className="w-3.5 h-3.5" />
                <span>CHAPTER 05 • NEXT CHAPTER</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight">
                Let&apos;s Write the <span className="text-gradient">Next Chapter</span> Together
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                I&apos;m actively seeking a full-time Software Developer role in the IT Services industry where I can contribute with React.js, JavaScript, Python, Core Java, and cloud web engineering.
              </p>
            </div>

            <div className="space-y-2.5 text-sm text-slate-300">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>{DEVELOPER_PROFILE.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400" />
                <a href={`tel:${DEVELOPER_PROFILE.socials.phone}`} className="hover:text-cyan-300 transition-colors">
                  {DEVELOPER_PROFILE.socials.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-violet-400" />
                <a href={`mailto:${DEVELOPER_PROFILE.socials.email}`} className="hover:text-cyan-300 transition-colors">
                  {DEVELOPER_PROFILE.socials.email}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={DEVELOPER_PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl glass-panel glass-panel-hover border border-white/10 text-sm text-slate-200"
              >
                <Github className="w-4 h-4 text-white" />
                <span>GitHub</span>
              </a>
              <a
                href={DEVELOPER_PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 p-3 rounded-xl glass-panel glass-panel-hover border border-white/10 text-sm text-slate-200"
              >
                <Linkedin className="w-4 h-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="col-span-2 flex items-center justify-center gap-2.5 p-3 rounded-xl glass-panel glass-panel-hover border border-white/10 text-sm text-cyan-300"
              >
                <FileText className="w-4 h-4" />
                <span>View &amp; Download Resume PDF</span>
              </button>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <TiltSpotlightCard className="p-6 sm:p-8">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-400/15 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-white">Message Sent</h3>
                  <p className="text-sm text-slate-400 max-w-md mx-auto">
                    Thank you for reaching out! I&apos;ll get back to you shortly. You can also connect directly on LinkedIn or email me.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 rounded-xl glass-panel border border-white/15 text-xs font-mono text-cyan-300 hover:border-cyan-400/50 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-mono text-slate-300">
                        YOUR NAME
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Recruiter / Hiring Manager"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs font-mono text-slate-300">
                        EMAIL ADDRESS
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-mono text-slate-300">
                      MESSAGE
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Let's discuss a Software Developer opportunity or project..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <span className="text-xs font-mono text-slate-400">
                      Direct: {DEVELOPER_PROFILE.socials.email}
                    </span>
                    <button
                      type="submit"
                      className="btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 text-slate-950 font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/45 transition-all"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </TiltSpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
