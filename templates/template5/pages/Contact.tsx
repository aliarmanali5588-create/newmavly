import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '../components/Button';

const PROJECT_TYPES = [
  'Brand Strategy',
  'Visual Identity',
  'Art Direction',
  'Digital Experience',
  'Creative Development',
  'Motion & Interactive',
  'Other',
];

const BUDGET_TIERS = [
  '$15k – $30k USD',
  '$30k – $60k USD',
  '$60k – $120k USD',
  '$120k+ USD',
  'Exploratory Scope',
];

export const Contact: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState('Digital Experience');
  const [budget, setBudget] = useState('$30k – $60k USD');
  const [timeline, setTimeline] = useState('Q2 / Q3 Window');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    type: string;
    budget: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setError('Please complete Full Name, Email Address, and Message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmittedRecord({
      name: fullName.trim(),
      type: projectType,
      budget,
    });
    setFullName('');
    setEmail('');
    setCompany('');
    setMessage('');
  };

  return (
    <div className="bg-[#111315] text-[#F4F2ED]">
      {/* Hero */}
      <section className="border-b border-white/12 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#969A9E]">
            <span className="inline-block h-[2px] w-4 bg-[#FF613F]" aria-hidden="true" />
            <span>PROJECT INQUIRY</span>
          </p>
          <h1 className="t5-display mt-4 text-4xl leading-[0.98] font-extrabold tracking-[-0.03em] text-[#F4F2ED] sm:text-6xl">
            Let&apos;s make something <span className="text-[#FF613F]">matter.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#969A9E]">
            Tell us what you&apos;re building, exploring or imagining.
          </p>
        </div>
      </section>

      {/* Validated Project Brief Form + Direct Demo Notes */}
      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="border border-white/12 bg-[#191C20] p-6 sm:p-10 lg:col-span-8">
            <h2 className="t5-display text-2xl font-bold text-[#F4F2ED]">
              Project Brief
            </h2>
            <p className="mt-1.5 text-xs text-[#969A9E]">
              Interactive client-side validation only — no external emails or CRM records are sent from this preview.
            </p>

            {submittedRecord ? (
              <div className="mt-8 border border-[#FF613F]/60 bg-[#111315] p-6 sm:p-8">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF613F]">
                  <Check className="h-4 w-4" />
                  <span>Preview Brief Validated Locally</span>
                </div>
                <p className="mt-3 text-base leading-relaxed text-[#F4F2ED]">
                  Thank you, <span className="font-semibold">{submittedRecord.name}</span>. Your brief for{' '}
                  <span className="text-[#FF8A70]">{submittedRecord.type}</span> ({submittedRecord.budget}) has been recorded locally in this preview session without live transmission.
                </p>
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-6"
                  onClick={() => setSubmittedRecord(null)}
                >
                  Submit Another Brief
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#969A9E]">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="mt-2 w-full border border-white/16 bg-[#111315] px-4 py-3 text-sm text-[#F4F2ED] placeholder:text-[#969A9E]/55 focus:border-[#FF613F] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#969A9E]">
                      Email Address *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@brand.example"
                      className="mt-2 w-full border border-white/16 bg-[#111315] px-4 py-3 text-sm text-[#F4F2ED] placeholder:text-[#969A9E]/55 focus:border-[#FF613F] focus:outline-none"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#969A9E]">
                      Company / Brand
                    </span>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Atelier / Organization"
                      className="mt-2 w-full border border-white/16 bg-[#111315] px-4 py-3 text-sm text-[#F4F2ED] placeholder:text-[#969A9E]/55 focus:border-[#FF613F] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#969A9E]">
                      Project Type
                    </span>
                    <select
                      value={projectType}
                      onChange={(e) => setProjectType(e.target.value)}
                      className="mt-2 w-full border border-white/16 bg-[#111315] px-4 py-3 text-sm text-[#F4F2ED] focus:border-[#FF613F] focus:outline-none"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#969A9E]">
                      Project Budget
                    </span>
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="mt-2 w-full border border-white/16 bg-[#111315] px-4 py-3 text-sm text-[#F4F2ED] focus:border-[#FF613F] focus:outline-none"
                    >
                      {BUDGET_TIERS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#969A9E]">
                      Target Timeline
                    </span>
                    <input
                      type="text"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      placeholder="8–12 weeks"
                      className="mt-2 w-full border border-white/16 bg-[#111315] px-4 py-3 text-sm text-[#F4F2ED] placeholder:text-[#969A9E]/55 focus:border-[#FF613F] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#969A9E]">
                    Message *
                  </span>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share key objectives, visual references, or technical ambitions..."
                    className="mt-2 w-full border border-white/16 bg-[#111315] px-4 py-3 text-sm text-[#F4F2ED] placeholder:text-[#969A9E]/55 focus:border-[#FF613F] focus:outline-none"
                  />
                </label>

                {error && (
                  <p className="text-xs font-medium text-[#FF8A70]" role="alert">
                    {error}
                  </p>
                )}

                <Button type="submit" variant="accent" size="lg">
                  Submit Preview Brief
                </Button>
              </form>
            )}
          </div>

          <div className="space-y-6 lg:col-span-4">
            <div className="border border-white/12 bg-[#191C20] p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF613F]">
                Illustrative Contact
              </p>
              <p className="t5-display mt-3 text-xl font-bold text-[#F4F2ED]">
                hello@northstar-demo.example
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#969A9E]">
                Fictional inquiry address displayed as part of this creative agency demonstration template.
              </p>
            </div>

            <div className="border border-[#111315]/12 bg-[#F3F1EB] p-7 text-[#181A1C]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF613F]">
                Engagement Focus
              </p>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#181A1C]">
                <li>01 · Brand Systems & Identity</li>
                <li>02 · Interactive WebGL Flagships</li>
                <li>03 · Creative Direction & Launch</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
