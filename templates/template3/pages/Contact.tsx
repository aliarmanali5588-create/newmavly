import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { TextReveal } from '../components/TextReveal';
import { Button } from '../components/Button';

interface InquiryState {
  fullName: string;
  email: string;
  company: string;
  projectType: string;
  budgetRange: string;
  message: string;
}

const INITIAL_INQUIRY: InquiryState = {
  fullName: '',
  email: '',
  company: '',
  projectType: 'Brand Identity',
  budgetRange: '$15k – $30k (Illustrative)',
  message: '',
};

const PROJECT_TYPES = [
  'Brand Identity',
  'Art Direction',
  'Digital Experience',
  'Creative Development',
  'Other',
] as const;

const BUDGET_RANGES = [
  '$15k – $30k (Illustrative)',
  '$30k – $60k (Illustrative)',
  '$60k+ (Illustrative)',
  'Exploratory / Scope Open (Illustrative)',
] as const;

export const Contact: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState<InquiryState>(INITIAL_INQUIRY);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryState, string>>>(
    {}
  );
  const [submitted, setSubmitted] = useState<InquiryState | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const validate = (): boolean => {
    const next: Partial<Record<keyof InquiryState, string>> = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please provide your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (form.message.trim().length < 12) {
      next.message =
        'Please share a short outline of your project or idea (at least 12 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted({ ...form });
  };

  return (
    <section className="bg-[#F4F1EA] pb-24 pt-12 sm:pb-32 sm:pt-20">
      <ResponsiveContainer>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left: Editorial Framing & Illustrative Studio Details */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-8 lg:col-span-5"
          >
            <div>
              <p className="t3-eyebrow mb-4 text-[#77746D]">COMMISSION &amp; DIALOGUE</p>
              <TextReveal
                as="h1"
                text="Let's make something meaningful."
                className="t3-editorial text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-[0.98] tracking-[-0.03em] text-[#111111]"
              />
              <p className="mt-5 text-[15.5px] leading-[1.7] text-[#77746D]">
                Tell us a little about your idea, and let&apos;s explore what it could become.
              </p>
            </div>

            <div className="space-y-6 border-t border-[rgba(17,17,17,0.14)] pt-7">
              <div>
                <p className="t3-mono text-[10.5px] uppercase tracking-[0.18em] text-[#77746D]">
                  Electronic Mail (Illustrative)
                </p>
                <p className="mt-1 text-[15px] font-medium text-[#111111]">
                  studio@monograph.example
                </p>
              </div>

              <div>
                <p className="t3-mono text-[10.5px] uppercase tracking-[0.18em] text-[#77746D]">
                  Studio Location (Illustrative)
                </p>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-[#171717]">
                  Talstrasse Atelier, Zurich &amp; Copenhagen
                  <br />
                  Collaborating across timezones
                </p>
              </div>

              <div>
                <p className="t3-mono text-[10.5px] uppercase tracking-[0.18em] text-[#77746D]">
                  Social Profiles (Demo Placeholders)
                </p>
                <div className="mt-2 flex flex-wrap gap-3 text-[13px] text-[#111111]">
                  {['Instagram (Demo)', 'Are.na (Demo)', 'Behance (Demo)'].map(
                    (profile) => (
                      <button
                        key={profile}
                        type="button"
                        onClick={() =>
                          setSocialNotice(
                            `${profile} is an illustrative placeholder link in this template preview.`
                          )
                        }
                        className="cursor-pointer border-b border-[rgba(17,17,17,0.3)] pb-0.5 transition-colors hover:border-[#111111]"
                      >
                        {profile}
                      </button>
                    )
                  )}
                </div>
                {socialNotice && (
                  <p className="mt-2 t3-mono text-[11px] text-[#77746D]">
                    {socialNotice}
                  </p>
                )}
              </div>

              <div className="border border-[rgba(17,17,17,0.14)] bg-[#FBFAF7] p-4">
                <p className="t3-mono text-[11px] leading-[1.55] text-[#77746D]">
                  Preview Notice: Validation and submission on this page run locally in browser state. No real email or external inquiry is transmitted.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Commission Form */}
          <div className="lg:col-span-7">
            <div className="border border-[rgba(17,17,17,0.16)] bg-[#FBFAF7] p-7 sm:p-10">
              {submitted ? (
                <div role="status" className="space-y-5 py-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center border border-[#111111] bg-[#C6E56B] text-[#111111]">
                    <Check className="h-5 w-5" strokeWidth={2.2} />
                  </div>
                  <h2 className="t3-editorial text-[32px] font-medium leading-[1.1] text-[#111111]">
                    Inquiry noted locally (Template Preview)
                  </h2>
                  <p className="text-[15px] leading-[1.7] text-[#77746D]">
                    Thank you, <strong className="text-[#111111]">{submitted.fullName}</strong>. Your <strong className="text-[#111111]">{submitted.projectType}</strong> brief ({submitted.budgetRange}) has been validated locally in this interactive preview. Because this is a frontend template demonstration, no external email has been sent.
                  </p>
                  <div className="pt-2">
                    <Button
                      variant="carbon"
                      size="md"
                      onClick={() => {
                        setSubmitted(null);
                        setForm(INITIAL_INQUIRY);
                        setErrors({});
                      }}
                    >
                      Compose Another Preview Note
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="m3-full-name"
                        className="mb-1.5 block t3-mono text-[11px] uppercase tracking-[0.14em] text-[#77746D]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="m3-full-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            fullName: e.target.value,
                          }))
                        }
                        placeholder="Clara Lindqvist"
                        className="h-11 w-full border border-[rgba(17,17,17,0.18)] bg-[#F4F1EA] px-3.5 text-[14px] text-[#111111] placeholder:text-[#77746D]/60 focus:border-[#111111] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-[12px] text-[#B91C1C]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="m3-email"
                        className="mb-1.5 block t3-mono text-[11px] uppercase tracking-[0.14em] text-[#77746D]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="m3-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder="clara@studio.example"
                        className="h-11 w-full border border-[rgba(17,17,17,0.18)] bg-[#F4F1EA] px-3.5 text-[14px] text-[#111111] placeholder:text-[#77746D]/60 focus:border-[#111111] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-[12px] text-[#B91C1C]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="m3-company"
                      className="mb-1.5 block t3-mono text-[11px] uppercase tracking-[0.14em] text-[#77746D]"
                    >
                      Company / Studio
                    </label>
                    <input
                      id="m3-company"
                      type="text"
                      value={form.company}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, company: e.target.value }))
                      }
                      placeholder="Nordic Cultural Press"
                      className="h-11 w-full border border-[rgba(17,17,17,0.18)] bg-[#F4F1EA] px-3.5 text-[14px] text-[#111111] placeholder:text-[#77746D]/60 focus:border-[#111111] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="m3-project-type"
                        className="mb-1.5 block t3-mono text-[11px] uppercase tracking-[0.14em] text-[#77746D]"
                      >
                        Project Type
                      </label>
                      <select
                        id="m3-project-type"
                        value={form.projectType}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            projectType: e.target.value,
                          }))
                        }
                        className="h-11 w-full border border-[rgba(17,17,17,0.18)] bg-[#F4F1EA] px-3.5 text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
                      >
                        {PROJECT_TYPES.map((pt) => (
                          <option key={pt} value={pt}>
                            {pt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="m3-budget"
                        className="mb-1.5 block t3-mono text-[11px] uppercase tracking-[0.14em] text-[#77746D]"
                      >
                        Budget Range (Illustrative)
                      </label>
                      <select
                        id="m3-budget"
                        value={form.budgetRange}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            budgetRange: e.target.value,
                          }))
                        }
                        className="h-11 w-full border border-[rgba(17,17,17,0.18)] bg-[#F4F1EA] px-3.5 text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none"
                      >
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="m3-message"
                      className="mb-1.5 block t3-mono text-[11px] uppercase tracking-[0.14em] text-[#77746D]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="m3-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Describe the context, timeline, and creative ambition..."
                      className="w-full border border-[rgba(17,17,17,0.18)] bg-[#F4F1EA] p-3.5 text-[14px] text-[#111111] placeholder:text-[#77746D]/60 focus:border-[#111111] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-[12px] text-[#B91C1C]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <Button type="submit" variant="carbon" size="lg">
                      Submit Commission Note (Preview)
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </ResponsiveContainer>
    </section>
  );
};

export default Contact;
