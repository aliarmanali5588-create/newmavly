import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Mail, Clock, ShieldCheck } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { FAQItem } from '../components/FAQItem';
import { FORMAFLOW_FAQS } from '../data/formaflowData';

interface FormState {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  inquiryType: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  company: '',
  teamSize: '15–50 members',
  inquiryType: 'Platform Demo',
  message: '',
};

export const Contact: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid work email address.';
    }
    if (!form.company.trim()) {
      next.company = 'Please include your company or studio name.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please share a brief note about your workflow (10+ characters).';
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
    <>
      <section className="relative overflow-hidden bg-[#101114] pb-20 pt-12 sm:pb-28 sm:pt-20">
        <div
          aria-hidden="true"
          className="t2-grid-bg pointer-events-none absolute inset-0 opacity-40"
        />

        <ResponsiveContainer className="relative z-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Sales Inquiry & Support Information */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44 }}
              className="space-y-8 lg:col-span-5"
            >
              <div>
                <p className="t2-eyebrow mb-4">CONTACT &amp; SALES INQUIRY</p>
                <h1 className="t2-display text-[clamp(2.2rem,4.2vw,3.4rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F5F5F3]">
                  Start a conversation with FormaFlow.
                </h1>
                <p className="mt-4 text-[15.5px] leading-[1.7] text-[#A2A5AE]">
                  Tell us about your team structure and release cadence. Form submissions in this template preview are handled locally in the browser.
                </p>
              </div>

              <div className="space-y-4 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-1 h-4.5 w-4.5 shrink-0 text-[#9A8CFF]" />
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#F5F5F3]">
                      Product &amp; Sales Desk
                    </p>
                    <p className="text-[13px] text-[#A2A5AE]">
                      hello@formaflow.example (Illustrative)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-1 h-4.5 w-4.5 shrink-0 text-[#76D9C7]" />
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#F5F5F3]">
                      Support Hours
                    </p>
                    <p className="text-[13px] text-[#A2A5AE]">
                      Monday – Friday · 08:00 – 19:00 UTC (Illustrative)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <ShieldCheck className="mt-1 h-4.5 w-4.5 shrink-0 text-[#C4BAFF]" />
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#F5F5F3]">
                      Template Preview Notice
                    </p>
                    <p className="text-[13px] text-[#A2A5AE]">
                      Validation and confirmation below simulate an inquiry flow locally with zero external data transmission.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Validated Interactive Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/12 bg-[#17191F] p-6 sm:p-8">
                {submitted ? (
                  <div role="status" className="space-y-5 py-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76D9C7]/50 bg-[#76D9C7]/15 text-[#76D9C7]">
                      <Check className="h-5 w-5" strokeWidth={2.2} />
                    </div>
                    <h2 className="t2-display text-[24px] font-semibold text-[#F5F5F3]">
                      Inquiry recorded locally (Preview)
                    </h2>
                    <p className="text-[14.5px] leading-[1.68] text-[#A2A5AE]">
                      Thank you, <strong className="text-[#F5F5F3]">{submitted.name}</strong>. Your <strong className="text-[#C4BAFF]">{submitted.inquiryType}</strong> note for <strong className="text-[#F5F5F3]">{submitted.company}</strong> ({submitted.teamSize}) was validated locally in this interactive template preview. No external submission was sent.
                    </p>
                    <div className="pt-2">
                      <Button
                        variant="secondary"
                        size="md"
                        onClick={() => {
                          setSubmitted(null);
                          setForm(INITIAL_FORM);
                          setErrors({});
                        }}
                      >
                        Submit Another Preview Inquiry
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="ff-contact-name"
                          className="mb-1.5 block text-[12px] font-medium text-[#A2A5AE]"
                        >
                          Name *
                        </label>
                        <input
                          id="ff-contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder="Jordan Mercer"
                          className="h-11 w-full rounded-lg border border-white/15 bg-[#101114] px-3.5 text-[14px] text-[#F5F5F3] placeholder:text-[#A2A5AE]/45 focus:border-[#9A8CFF] focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1 text-[12px] text-[#F87171]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="ff-contact-email"
                          className="mb-1.5 block text-[12px] font-medium text-[#A2A5AE]"
                        >
                          Work Email *
                        </label>
                        <input
                          id="ff-contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="jordan@company.example"
                          className="h-11 w-full rounded-lg border border-white/15 bg-[#101114] px-3.5 text-[14px] text-[#F5F5F3] placeholder:text-[#A2A5AE]/45 focus:border-[#9A8CFF] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1 text-[12px] text-[#F87171]">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="ff-contact-company"
                          className="mb-1.5 block text-[12px] font-medium text-[#A2A5AE]"
                        >
                          Company *
                        </label>
                        <input
                          id="ff-contact-company"
                          type="text"
                          value={form.company}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              company: e.target.value,
                            }))
                          }
                          placeholder="Northline Systems"
                          className="h-11 w-full rounded-lg border border-white/15 bg-[#101114] px-3.5 text-[14px] text-[#F5F5F3] placeholder:text-[#A2A5AE]/45 focus:border-[#9A8CFF] focus:outline-none"
                        />
                        {errors.company && (
                          <p className="mt-1 text-[12px] text-[#F87171]">
                            {errors.company}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="ff-contact-size"
                          className="mb-1.5 block text-[12px] font-medium text-[#A2A5AE]"
                        >
                          Team Size
                        </label>
                        <select
                          id="ff-contact-size"
                          value={form.teamSize}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              teamSize: e.target.value,
                            }))
                          }
                          className="h-11 w-full rounded-lg border border-white/15 bg-[#101114] px-3.5 text-[14px] text-[#F5F5F3] focus:border-[#9A8CFF] focus:outline-none"
                        >
                          <option value="1–14 members">1–14 members</option>
                          <option value="15–50 members">15–50 members</option>
                          <option value="51–200 members">51–200 members</option>
                          <option value="200+ members">200+ members</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="ff-contact-type"
                        className="mb-1.5 block text-[12px] font-medium text-[#A2A5AE]"
                      >
                        Inquiry Type
                      </label>
                      <select
                        id="ff-contact-type"
                        value={form.inquiryType}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            inquiryType: e.target.value,
                          }))
                        }
                        className="h-11 w-full rounded-lg border border-white/15 bg-[#101114] px-3.5 text-[14px] text-[#F5F5F3] focus:border-[#9A8CFF] focus:outline-none"
                      >
                        <option value="Platform Demo">Platform Demo</option>
                        <option value="Team Migration">Team Migration</option>
                        <option value="Custom Workspace Plan">
                          Custom Workspace Plan
                        </option>
                        <option value="General Support">General Support</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="ff-contact-message"
                        className="mb-1.5 block text-[12px] font-medium text-[#A2A5AE]"
                      >
                        Message *
                      </label>
                      <textarea
                        id="ff-contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                        placeholder="Share what workflows or milestones you want to organize in FormaFlow..."
                        className="w-full rounded-lg border border-white/15 bg-[#101114] p-3.5 text-[14px] text-[#F5F5F3] placeholder:text-[#A2A5AE]/45 focus:border-[#9A8CFF] focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1 text-[12px] text-[#F87171]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1">
                      <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                        Send Inquiry (Preview)
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </ResponsiveContainer>
      </section>

      {/* Contact FAQ */}
      <section className="border-t border-white/10 bg-[#17191F] py-20 sm:py-24">
        <ResponsiveContainer>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="ONBOARDING & SUPPORT"
                title="Before your walkthrough."
                tone="teal"
              />
            </div>
            <div className="border-t border-white/10 lg:col-span-7">
              {FORMAFLOW_FAQS.slice(0, 4).map((item, idx) => (
                <FAQItem
                  key={item.question}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openFaq === idx}
                  onToggle={() =>
                    setOpenFaq((prev) => (prev === idx ? null : idx))
                  }
                />
              ))}
            </div>
          </div>
        </ResponsiveContainer>
      </section>
    </>
  );
};

export default Contact;
