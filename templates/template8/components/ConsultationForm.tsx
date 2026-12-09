import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import {
  MERIDIAN_INDUSTRIES,
  MERIDIAN_SERVICES,
} from '../data/corporateData';
import { Button } from './Button';

export interface ConsultationFormProps {
  initialService?: string;
  initialIndustry?: string;
}

interface ConsultationErrors {
  fullName?: string;
  workEmail?: string;
  companyName?: string;
  jobTitle?: string;
  projectDescription?: string;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  initialService = 'Business Strategy',
  initialIndustry = 'Technology',
}) => {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [industry, setIndustry] = useState(initialIndustry);
  const [companySize, setCompanySize] = useState('250 – 1,000 Employees');
  const [serviceInterest, setServiceInterest] = useState(initialService);
  const [budgetRange, setBudgetRange] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [preferredContact, setPreferredContact] = useState('Work Email');
  const [errors, setErrors] = useState<ConsultationErrors>({});
  const [confirmedSummary, setConfirmedSummary] = useState<{
    fullName: string;
    companyName: string;
    serviceInterest: string;
    industry: string;
    preferredContact: string;
  } | null>(null);

  useEffect(() => {
    if (initialService) setServiceInterest(initialService);
  }, [initialService]);

  useEffect(() => {
    if (initialIndustry) setIndustry(initialIndustry);
  }, [initialIndustry]);

  const validate = (): ConsultationErrors => {
    const next: ConsultationErrors = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!workEmail.trim()) {
      next.workEmail = 'Please provide a work email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      next.workEmail = 'Please enter a valid email address format.';
    }
    if (!companyName.trim()) next.companyName = 'Please enter your company name.';
    if (!jobTitle.trim()) next.jobTitle = 'Please provide your role or title.';
    if (!projectDescription.trim() || projectDescription.trim().length < 15) {
      next.projectDescription =
        'Please summarize your strategic objective or scope (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setConfirmedSummary({
      fullName: fullName.trim(),
      companyName: companyName.trim(),
      serviceInterest,
      industry,
      preferredContact,
    });
  };

  if (confirmedSummary) {
    return (
      <div className="border border-[#5276D8]/45 bg-[#FFFFFF] p-7 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5276D8]">
          <Check className="h-4 w-4" />
          <span>Consultation Request Validated Locally (Demo)</span>
        </div>

        <h3 className="t8-display mt-3 text-2xl font-semibold text-[#172B3A] sm:text-3xl">
          Advisory brief prepared for {confirmedSummary.fullName}.
        </h3>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#172B3A]/12 py-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-[#747F89]">
              Organization
            </dt>
            <dd className="mt-1 font-medium text-[#172B3A]">
              {confirmedSummary.companyName} ({confirmedSummary.industry})
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-[#747F89]">
              Practice of Interest
            </dt>
            <dd className="mt-1 font-medium text-[#172B3A]">
              {confirmedSummary.serviceInterest}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-[#747F89]">
              Preferred Contact Method
            </dt>
            <dd className="mt-1 font-medium text-[#172B3A]">
              {confirmedSummary.preferredContact}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.14em] text-[#747F89]">
              Company Scale
            </dt>
            <dd className="t8-tabular mt-1 font-medium text-[#172B3A]">
              {companySize}
            </dd>
          </div>
        </dl>

        <p className="mt-4 text-xs leading-relaxed text-[#747F89]">
          Frontend Demonstration Notice: No live CRM pipeline, email relay, or external booking was executed, and no real consultation slot has been scheduled.
        </p>

        <Button
          variant="secondary"
          size="md"
          className="mt-6"
          onClick={() => setConfirmedSummary(null)}
        >
          Modify Consultation Details
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#172B3A]/14 bg-[#FFFFFF] p-6 sm:p-10"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5276D8]">
        Executive Consultation Brief
      </p>
      <h2 className="t8-display mt-2 text-2xl font-semibold text-[#172B3A] sm:text-3xl">
        Request a Partner Discussion
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-medium text-[#172B3A]">Full Name *</span>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Sophia Patel"
            aria-invalid={Boolean(errors.fullName)}
            className="mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
          />
          {errors.fullName && (
            <span className="mt-1 block text-xs text-[#B42318]" role="alert">
              {errors.fullName}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-medium text-[#172B3A]">Work Email *</span>
          <input
            type="email"
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            placeholder="s.patel@enterprise-demo.example"
            aria-invalid={Boolean(errors.workEmail)}
            className="mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
          />
          {errors.workEmail && (
            <span className="mt-1 block text-xs text-[#B42318]" role="alert">
              {errors.workEmail}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-medium text-[#172B3A]">Company Name *</span>
          <input
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Veridian Commercial Bank"
            aria-invalid={Boolean(errors.companyName)}
            className="mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
          />
          {errors.companyName && (
            <span className="mt-1 block text-xs text-[#B42318]" role="alert">
              {errors.companyName}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-medium text-[#172B3A]">Job Title *</span>
          <input
            type="text"
            value={jobTitle}
            onChange={(e) => setJobTitle(e.target.value)}
            placeholder="EVP Commercial Strategy"
            aria-invalid={Boolean(errors.jobTitle)}
            className="mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
          />
          {errors.jobTitle && (
            <span className="mt-1 block text-xs text-[#B42318]" role="alert">
              {errors.jobTitle}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-medium text-[#172B3A]">Industry *</span>
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
          >
            {MERIDIAN_INDUSTRIES.map((sector) => (
              <option key={sector.id} value={sector.name}>
                {sector.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-medium text-[#172B3A]">Company Size *</span>
          <select
            value={companySize}
            onChange={(e) => setCompanySize(e.target.value)}
            className="t8-tabular mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
          >
            <option>50 – 250 Employees</option>
            <option>250 – 1,000 Employees</option>
            <option>1,000 – 5,000 Employees</option>
            <option>5,000+ Enterprise</option>
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-medium text-[#172B3A]">
            Service of Interest *
          </span>
          <select
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            className="mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
          >
            {MERIDIAN_SERVICES.map((svc) => (
              <option key={svc.slug} value={svc.name}>
                {svc.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-xs font-medium text-[#172B3A]">
            Project Budget Range (Optional)
          </span>
          <select
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="t8-tabular mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
          >
            <option value="">Prefer to discuss during scoping</option>
            <option value="$75k – $150k">$75k – $150k (Advisory Sprint)</option>
            <option value="$150k – $350k">$150k – $350k (Program Engagement)</option>
            <option value="$350k+">$350k+ (Multi-Division Transformation)</option>
          </select>
        </label>
      </div>

      <div className="mt-5">
        <span className="block text-xs font-medium text-[#172B3A]">
          Preferred Contact Method *
        </span>
        <div className="mt-2 flex flex-wrap gap-3">
          {['Work Email', 'Executive Phone Call', 'Video Briefing'].map((method) => {
            const active = preferredContact === method;
            return (
              <button
                key={method}
                type="button"
                onClick={() => setPreferredContact(method)}
                aria-pressed={active}
                className={`min-h-[40px] border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'border-[#5276D8] bg-[#E8EEF9] text-[#172B3A]'
                    : 'border-[#172B3A]/20 bg-[#F7F7F3] text-[#54606A] hover:border-[#172B3A]'
                }`}
              >
                {method}
              </button>
            );
          })}
        </div>
      </div>

      <label className="mt-5 block">
        <span className="text-xs font-medium text-[#172B3A]">
          Project Description &amp; Objectives *
        </span>
        <textarea
          rows={4}
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="Outline the strategic question, operational timeline, or organizational priorities..."
          aria-invalid={Boolean(errors.projectDescription)}
          className="mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
        />
        {errors.projectDescription && (
          <span className="mt-1 block text-xs text-[#B42318]" role="alert">
            {errors.projectDescription}
          </span>
        )}
      </label>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="primary" size="lg">
          Submit Consultation Request
        </Button>
        <span className="text-xs text-[#747F89]">
          Frontend demonstration only — no real submission occurs.
        </span>
      </div>
    </form>
  );
};
