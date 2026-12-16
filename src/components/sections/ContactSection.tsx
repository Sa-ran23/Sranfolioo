import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Code2,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';
import { GithubIcon, LinkedinIcon } from '../ui/SocialIcons';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!e.currentTarget.reportValidity()) return;

  const recipient = encodeURIComponent(PROFILE.email.trim());

  const subject = encodeURIComponent(
    formState.subject.trim() ||
    `Portfolio Inquiry from ${formState.name}`
  );

  const body = encodeURIComponent(
    `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
  );

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`;

  window.open(gmailUrl, '_blank', 'noopener,noreferrer');
};


  return (
    <section
      id="contact"
      className="lavender-section-bg border-t border-violet-100/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something meaningful together"
          subtitle="Open to Frontend, Backend, and Full-Stack Developer opportunities. Feel free to reach out directly or send a quick message."
        />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.4 }}
            className="flex w-full min-w-0 flex-col justify-between rounded-3xl border border-violet-200/80 bg-white/95 p-5 shadow-sm sm:p-8 lg:col-span-5"
          >
            <div className="min-w-0">
              <h3 className="font-display text-xl font-bold text-slate-900">
                Direct Contact
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Recruiters and engineering teams can reach me directly via email, phone, or LinkedIn — or download my full resume below.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-violet-100 bg-violet-50/50 p-3 sm:flex-nowrap sm:p-3.5">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-violet-700 shadow-xs">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block break-all text-sm font-semibold text-slate-900 hover:text-violet-700 sm:truncate sm:break-normal"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-violet-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-violet-700 transition-colors hover:bg-violet-50"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-sky-600 shadow-xs">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Phone
                    </p>
                    <a
                      href="tel:+919094656457"
                      className="text-sm font-semibold text-slate-900 hover:text-sky-700"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-violet-600 shadow-xs">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Socials & Resume */}
            <div className="mt-7 space-y-4 border-t border-slate-100 pt-6">
              <a
                href={PROFILE.resumeUrl}
                download="Sarankumar_Resume.pdf"
                className="royal-sky-bg flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition-transform hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" />
                Download Full Resume (PDF)
              </a>

              <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-3">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-sky-300 hover:text-sky-700"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-violet-300 hover:text-violet-700"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  LeetCode
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Interactive Message Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="w-full min-w-0 rounded-3xl border border-violet-100 bg-white/95 p-5 shadow-sm sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-xl font-bold text-slate-900">
              Send a Message
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Have an opening, freelance idea, or question? Drop a note below.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, name: e.target.value }))
                  }
                  placeholder="Alex Rivera"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-100"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, email: e.target.value }))
                  }
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-100"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={formState.subject}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, subject: e.target.value }))
                }
                placeholder="Full-Stack / React Developer Opportunity"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-100"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={formState.message}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, message: e.target.value }))
                }
                placeholder="Tell me about the role or project you'd like to collaborate on..."
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 outline-none transition-colors focus:border-violet-500 focus:bg-white focus:ring-2 focus:ring-violet-100"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="royal-sky-bg inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                <Send className="h-4 w-4" />
                Open Email Draft
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
