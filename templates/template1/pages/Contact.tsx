import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { ResponsiveContainer } from '../../shared/ResponsiveContainer';
import { Button } from '../components/Button';

interface FormValues {
  fullName: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  projectType: 'Private Residence',
  budget: '€750k – €1.5M',
  message: '',
};

const INQUIRY_FAQS = [
  {
    q: 'At what stage should we reach out about a new project?',
    a: 'Early conversations are always welcome—even before purchasing land or finalizing your brief. A preliminary site and daylight feasibility review often unlocks quiet spatial potential.',
  },
  {
    q: 'Do you take commissions outside Denmark and Norway?',
    a: 'While our workshops are based in Copenhagen and Oslo, we selectively undertake residential and cultural projects across Europe when aligned with local craft partners.',
  },
  {
    q: 'What is included in an initial architectural consultation?',
    a: 'We review your site context, desired spatial program, approximate timeline, and target investment range to outline how Atelier Nord would structure Phase 01 feasibility.',
  },
] as const;

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const Contact: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPreview, setSubmittedPreview] = useState<FormValues | null>(
    null
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const validate = (form: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    const emailTrimmed = form.email.trim();
    if (!emailTrimmed) {
      next.email = 'Please provide an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.projectType.trim()) {
      next.projectType = 'Please select a project type.';
    }
    if (form.message.trim().length < 15) {
      next.message =
        'Please share a brief note about your site, location, or vision (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedPreview({ ...values });
    setValues(INITIAL_VALUES);
  };

  return (
    <div>
      {/* 1. Contact Hero */}
      <section className="bg-[#F6F4EF] pb-14 pt-12 sm:pb-20 sm:pt-20">
        <ResponsiveContainer>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
            className="max-w-3xl"
          >
            <p className="t1-eyebrow mb-4">CONTACT &amp; INQUIRIES</p>
            <h1 className="t1-serif text-[clamp(2.6rem,5vw,4.3rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#20231F]">
              Begin a conversation.
            </h1>
            <p className="mt-6 max-w-[52ch] text-[16px] leading-[1.75] text-[#20231F]/80">
              Share your site, spatial ambitions, or upcoming cultural commission. Our studio partners review every inquiry thoughtfully.
            </p>
          </motion.div>
        </ResponsiveContainer>
      </section>

      {/* 2. Form & Studio Information */}
      <section className="border-t border-[#C1B8A9]/55 bg-[#FBFAF7] py-16 sm:py-24">
        <ResponsiveContainer>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Validated Contact Form */}
            <div className="lg:col-span-7">
              <p className="t1-eyebrow mb-2">PROJECT BRIEF</p>
              <h2 className="t1-serif text-[30px] font-normal text-[#20231F]">
                Tell us about your space.
              </h2>

              {submittedPreview ? (
                <div
                  role="status"
                  className="mt-8 border border-[#38483D]/40 bg-[#F6F4EF] p-7 sm:p-9"
                >
                  <div className="flex items-center gap-3 text-[#38483D]">
                    <span className="flex h-9 w-9 items-center justify-center border border-[#38483D]/35 bg-[#FBFAF7]">
                      <Check className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                    <h3 className="t1-serif text-[26px] text-[#20231F]">
                      Inquiry Preview Recorded
                    </h3>
                  </div>

                  <p className="mt-4 text-[14.5px] leading-[1.7] text-[#20231F]/80">
                    Thank you, <strong className="font-medium text-[#20231F]">{submittedPreview.fullName}</strong>. Your inquiry for a <strong className="font-medium text-[#20231F]">{submittedPreview.projectType}</strong> ({submittedPreview.budget}) was validated locally in this interactive template preview. No external email was sent.
                  </p>

                  <div className="mt-6">
                    <Button
                      variant="secondary"
                      size="md"
                      onClick={() => setSubmittedPreview(null)}
                    >
                      Prepare Another Inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form
                  noValidate
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-6"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="atelier-full-name"
                        className="mb-2 block text-[12.5px] font-medium text-[#20231F]"
                      >
                        Full Name <span className="text-[#8B8478]">*</span>
                      </label>
                      <input
                        id="atelier-full-name"
                        type="text"
                        value={values.fullName}
                        onChange={(e) => {
                          setValues({ ...values, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        placeholder="e.g. Henrik Lindholm"
                        className={`h-12 w-full border bg-[#F6F4EF] px-4 text-[14px] text-[#20231F] placeholder:text-[#8B8478]/75 focus:outline-none ${
                          errors.fullName
                            ? 'border-[#8B3A3A]'
                            : 'border-[#C1B8A9] focus:border-[#20231F]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-[12px] text-[#8B3A3A]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="atelier-email"
                        className="mb-2 block text-[12.5px] font-medium text-[#20231F]"
                      >
                        Email Address <span className="text-[#8B8478]">*</span>
                      </label>
                      <input
                        id="atelier-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues({ ...values, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="name@domain.com"
                        className={`h-12 w-full border bg-[#F6F4EF] px-4 text-[14px] text-[#20231F] placeholder:text-[#8B8478]/75 focus:outline-none ${
                          errors.email
                            ? 'border-[#8B3A3A]'
                            : 'border-[#C1B8A9] focus:border-[#20231F]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-[12px] text-[#8B3A3A]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="atelier-project-type"
                        className="mb-2 block text-[12.5px] font-medium text-[#20231F]"
                      >
                        Project Type <span className="text-[#8B8478]">*</span>
                      </label>
                      <select
                        id="atelier-project-type"
                        value={values.projectType}
                        onChange={(e) =>
                          setValues({ ...values, projectType: e.target.value })
                        }
                        className="h-12 w-full border border-[#C1B8A9] bg-[#F6F4EF] px-4 text-[14px] text-[#20231F] focus:border-[#20231F] focus:outline-none"
                      >
                        <option value="Private Residence">Private Residence</option>
                        <option value="Interior Architecture">Interior Architecture</option>
                        <option value="Cultural or Public Pavilion">Cultural or Public Pavilion</option>
                        <option value="Spatial Planning & Feasibility">Spatial Planning &amp; Feasibility</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="atelier-budget"
                        className="mb-2 block text-[12.5px] font-medium text-[#20231F]"
                      >
                        Approximate Project Budget
                      </label>
                      <select
                        id="atelier-budget"
                        value={values.budget}
                        onChange={(e) =>
                          setValues({ ...values, budget: e.target.value })
                        }
                        className="h-12 w-full border border-[#C1B8A9] bg-[#F6F4EF] px-4 text-[14px] text-[#20231F] focus:border-[#20231F] focus:outline-none"
                      >
                        <option value="€400k – €750k">€400k – €750k</option>
                        <option value="€750k – €1.5M">€750k – €1.5M</option>
                        <option value="€1.5M – €3M">€1.5M – €3M</option>
                        <option value="€3M+">€3M+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="atelier-message"
                      className="mb-2 block text-[12.5px] font-medium text-[#20231F]"
                    >
                      Site &amp; Project Vision <span className="text-[#8B8478]">*</span>
                    </label>
                    <textarea
                      id="atelier-message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => {
                        setValues({ ...values, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Describe the site location, approximate scale, and desired timeline..."
                      className={`w-full border bg-[#F6F4EF] p-4 text-[14px] leading-[1.6] text-[#20231F] placeholder:text-[#8B8478]/75 focus:outline-none ${
                        errors.message
                          ? 'border-[#8B3A3A]'
                          : 'border-[#C1B8A9] focus:border-[#20231F]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-[12px] text-[#8B3A3A]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <Button type="submit" variant="primary" size="lg">
                      Submit Project Inquiry
                    </Button>
                    <span className="text-[12px] text-[#8B8478]">
                      Interactive preview form · Local validation only
                    </span>
                  </div>
                </form>
              )}
            </div>

            {/* Studio Information (Illustrative) */}
            <aside className="space-y-10 border-t border-[#C1B8A9]/55 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <div>
                <p className="t1-eyebrow mb-3">STUDIO OFFICES (ILLUSTRATIVE)</p>
                <div className="space-y-6 text-[14.5px] leading-[1.7] text-[#20231F]/82">
                  <div>
                    <h3 className="t1-serif text-[24px] text-[#20231F]">
                      Copenhagen
                    </h3>
                    <p className="mt-1">Bredgade 45, 3. sal</p>
                    <p>1260 København K, Denmark</p>
                    <p className="mt-1 text-[13px] text-[#8B8478]">
                      +45 33 14 20 80 (Illustrative)
                    </p>
                  </div>

                  <div className="border-t border-[#C1B8A9]/45 pt-5">
                    <h3 className="t1-serif text-[24px] text-[#20231F]">
                      Oslo
                    </h3>
                    <p className="mt-1">Bygdøy Allé 18</p>
                    <p>0262 Oslo, Norway</p>
                    <p className="mt-1 text-[13px] text-[#8B8478]">
                      +47 22 44 19 60 (Illustrative)
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#C1B8A9]/55 pt-6">
                <p className="t1-eyebrow mb-2">DIRECT CORRESPONDENCE</p>
                <p className="text-[14.5px] text-[#20231F]">
                  studio@ateliernord.example
                </p>
                <p className="mt-2 text-[13px] text-[#8B8478]">
                  Monday – Friday · 09:00 – 17:30 CET
                </p>
              </div>
            </aside>
          </div>
        </ResponsiveContainer>
      </section>

      {/* 3. Inquiry Guidance FAQ */}
      <section className="border-t border-[#C1B8A9]/55 bg-[#F6F4EF] py-20 sm:py-24">
        <ResponsiveContainer className="max-w-[900px]">
          <p className="t1-eyebrow mb-3">INQUIRY GUIDANCE</p>
          <h2 className="t1-serif text-[32px] font-normal text-[#20231F]">
            Before our first dialogue.
          </h2>

          <div className="mt-10 divide-y divide-[#C1B8A9]/65 border-y border-[#C1B8A9]/65">
            {INQUIRY_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38483D]"
                  >
                    <span className="t1-serif text-[23px] text-[#20231F]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#8B8478] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 max-w-[65ch] text-[14.5px] leading-[1.72] text-[#20231F]/80">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </ResponsiveContainer>
      </section>
    </div>
  );
};

export default Contact;
