import React, { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Button } from '../components/Button';

const CONTACT_FAQS = [
  {
    q: 'Are orders processed live in this preview storefront?',
    a: 'No. This Maison Élan experience is a complete interactive frontend showcase; bag items persist locally in your browser without submitting live payments or emails.',
  },
  {
    q: 'How are refill pods matched to full-size vessels?',
    a: 'Élan Renewal Serum (30 ml) and Daily Veil Moisturizer (50 ml) are engineered around twist-lock inner cartridges so outer porcelain and frosted glass vessels remain on your countertop.',
  },
  {
    q: 'Do any formulas include synthetic perfume oils?',
    a: 'All seven formulations omit synthetic fragrance oils. Subtle botanical scents arise gently from natural chamomile hydrosol, rosehip lipids, and trace vetiver root distillate.',
  },
  {
    q: 'How can I receive personalized routine guidance?',
    a: 'Use the inquiry form here with your preferred inquiry type and climate notes to test our concierge flow.',
  },
];

export const Contact: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Routine Consultation');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedPreview, setSubmittedPreview] = useState<{
    name: string;
    type: string;
  } | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your full name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email format.');
      return;
    }
    setError('');
    setSubmittedPreview({ name: fullName.trim(), type: inquiryType });
    setFullName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="bg-[#F5F0E8]">
      {/* Hero */}
      <section className="border-b border-[#30251F]/12 bg-[#FBF9F5] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#928575]">
            Client Concierge
          </p>
          <h1 className="t4-serif mt-3 text-4xl font-normal text-[#30251F] sm:text-5xl">
            We would love to hear from you.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#554B43]">
            Reach our botanical concierge regarding ingredient compatibility, refill pods, gifting orders, or press inquiries.
          </p>
        </div>
      </section>

      {/* Main Split Form + Concierge Details */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Inquiry Form */}
          <div className="border border-[#30251F]/12 bg-[#FBF9F5] p-6 sm:p-10 lg:col-span-7">
            <h2 className="t4-serif text-2xl text-[#30251F] sm:text-3xl">
              Concierge Inquiry
            </h2>
            <p className="mt-1.5 text-xs text-[#8E857C]">
              Client-side preview form — validates fields locally without dispatching external email.
            </p>

            {submittedPreview ? (
              <div className="mt-7 border border-[#30251F]/20 bg-[#F5F0E8] p-6">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#30251F]">
                  <Check className="h-4 w-4" />
                  <span>Preview Inquiry Recorded</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#554B43]">
                  Thank you, <span className="font-medium text-[#30251F]">{submittedPreview.name}</span>. Your <span className="font-medium text-[#30251F]">{submittedPreview.type}</span> inquiry was validated cleanly in this frontend preview.
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-5"
                  onClick={() => setSubmittedPreview(null)}
                >
                  Compose Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#8E857C]">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Claire Laurent"
                      className="mt-1.5 w-full border border-[#30251F]/20 bg-[#F5F0E8]/40 px-3.5 py-2.5 text-sm text-[#30251F] focus:border-[#30251F] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#8E857C]">
                      Email Address *
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="claire@example.com"
                      className="mt-1.5 w-full border border-[#30251F]/20 bg-[#F5F0E8]/40 px-3.5 py-2.5 text-sm text-[#30251F] focus:border-[#30251F] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#8E857C]">
                      Inquiry Type
                    </span>
                    <select
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="mt-1.5 w-full border border-[#30251F]/20 bg-[#F5F0E8]/40 px-3.5 py-2.5 text-sm text-[#30251F] focus:border-[#30251F] focus:outline-none"
                    >
                      <option>Routine Consultation</option>
                      <option>Vessel Refill Guidance</option>
                      <option>Order & Packaging Support</option>
                      <option>Atelier Press & Hospitality</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#8E857C]">
                      Subject
                    </span>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Winter layering question"
                      className="mt-1.5 w-full border border-[#30251F]/20 bg-[#F5F0E8]/40 px-3.5 py-2.5 text-sm text-[#30251F] focus:border-[#30251F] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#8E857C]">
                    Message *
                  </span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your climate, current routine steps, or vessel inquiry..."
                    className="mt-1.5 w-full border border-[#30251F]/20 bg-[#F5F0E8]/40 px-3.5 py-2.5 text-sm text-[#30251F] focus:border-[#30251F] focus:outline-none"
                  />
                </label>

                {error && (
                  <p className="text-xs text-[#7D3C2C]" role="alert">
                    {error}
                  </p>
                )}

                <Button type="submit" variant="primary" size="lg">
                  Submit Preview Inquiry
                </Button>
              </form>
            )}
          </div>

          {/* Right Info + FAQ */}
          <div className="space-y-8 lg:col-span-5">
            <div className="border border-[#30251F]/12 bg-[#FBF9F5] p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#928575]">
                Studio Concierge
              </p>
              <div className="mt-4 space-y-4 text-sm text-[#554B43]">
                <div>
                  <span className="block text-[10.5px] uppercase tracking-[0.16em] text-[#8E857C]">
                    Direct Correspondence
                  </span>
                  <span className="text-[#30251F]">care@maisonelan.example</span>
                </div>
                <div>
                  <span className="block text-[10.5px] uppercase tracking-[0.16em] text-[#8E857C]">
                    Montreal Atelier
                  </span>
                  <span>318 Rue Saint-Paul Ouest, Montreal</span>
                </div>
                <div>
                  <span className="block text-[10.5px] uppercase tracking-[0.16em] text-[#8E857C]">
                    Hours
                  </span>
                  <span>Monday – Friday · 9:00 – 17:30 EST</span>
                </div>
              </div>
            </div>

            <div className="border border-[#30251F]/12 bg-[#FBF9F5] p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#928575]">
                Common Questions
              </p>
              <div className="mt-4 divide-y divide-[#30251F]/12">
                {CONTACT_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 py-3.5 text-left text-xs font-medium text-[#30251F]"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="pb-4 text-xs leading-relaxed text-[#554B43]">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
