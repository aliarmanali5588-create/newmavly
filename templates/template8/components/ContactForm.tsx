import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from './Button';

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const ContactForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState('General Advisory Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [confirmedName, setConfirmedName] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: ContactErrors = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    if (!email.trim()) {
      next.email = 'Please enter a valid work email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address format.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please include a brief note (at least 10 characters).';
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setConfirmedName(name.trim());
    setName('');
    setEmail('');
    setOrganization('');
    setMessage('');
  };

  if (confirmedName) {
    return (
      <div className="border border-[#5276D8]/40 bg-[#FFFFFF] p-7 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5276D8]">
          <Check className="h-4 w-4" />
          <span>Demo Inquiry Validated Locally</span>
        </div>
        <h3 className="t8-display mt-3 text-2xl font-semibold text-[#172B3A]">
          Thank you, {confirmedName}.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#54606A]">
          Your message regarding <strong className="text-[#172B3A]">{subject}</strong> passed client-side form validation.
        </p>
        <p className="mt-4 border-t border-[#172B3A]/10 pt-3 text-xs text-[#747F89]">
          Frontend Demonstration Notice: No CRM record, email notification, or live corporate inquiry was transmitted externally.
        </p>
        <Button
          variant="secondary"
          size="md"
          className="mt-6"
          onClick={() => setConfirmedName(null)}
        >
          Send Another Message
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
        Direct Office Inquiry
      </p>
      <h2 className="t8-display mt-2 text-2xl font-semibold text-[#172B3A] sm:text-3xl">
        Contact Our Team
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-medium text-[#172B3A]">Full Name *</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Martin Halvorsen"
            aria-invalid={Boolean(errors.name)}
            className="mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
          />
          {errors.name && (
            <span className="mt-1 block text-xs text-[#B42318]" role="alert">
              {errors.name}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-medium text-[#172B3A]">Work Email *</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="m.halvorsen@company-demo.example"
            aria-invalid={Boolean(errors.email)}
            className="mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
          />
          {errors.email && (
            <span className="mt-1 block text-xs text-[#B42318]" role="alert">
              {errors.email}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-xs font-medium text-[#172B3A]">Company / Organization</span>
          <input
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Northbridge Precision Corp"
            className="mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="text-xs font-medium text-[#172B3A]">Inquiry Topic</span>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
          >
            <option>General Advisory Inquiry</option>
            <option>Press &amp; Publications</option>
            <option>Executive Speaking Request</option>
            <option>Office &amp; Administrative Desk</option>
          </select>
        </label>
      </div>

      <label className="mt-5 block">
        <span className="text-xs font-medium text-[#172B3A]">Message *</span>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can our corporate team assist your organization?"
          aria-invalid={Boolean(errors.message)}
          className="mt-1.5 w-full border border-[#172B3A]/20 bg-[#F7F7F3] px-3.5 py-2.5 text-sm text-[#172B3A] focus:border-[#5276D8] focus:bg-[#FFFFFF] focus:outline-none"
        />
        {errors.message && (
          <span className="mt-1 block text-xs text-[#B42318]" role="alert">
            {errors.message}
          </span>
        )}
      </label>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="primary" size="lg">
          Submit Inquiry
        </Button>
        <span className="text-xs text-[#747F89]">
          Local demo validation only — no data transmitted.
        </span>
      </div>
    </form>
  );
};
