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
  const [topic, setTopic] = useState('Suite & Seasonal Availability');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: ContactErrors = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    if (!email.trim()) {
      next.email = 'Please provide an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 8) {
      next.message = 'Please include a brief note (at least 8 characters).';
    }

    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setErrors({});
    setSubmittedName(name.trim());
    setName('');
    setEmail('');
    setMessage('');
  };

  if (submittedName) {
    return (
      <div className="border border-[#303C32]/25 bg-[#F8F6F0] p-7 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#697A64]">
          <Check className="h-4 w-4" />
          <span>Local Message Validated (Demo)</span>
        </div>
        <h3 className="t7-serif mt-3 text-3xl text-[#303C32]">
          Thank you, {submittedName}.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#4C5048]">
          Your concierge note regarding <strong className="font-medium text-[#303C32]">{topic}</strong> passed local validation.
        </p>
        <p className="mt-4 border-t border-[#303C32]/12 pt-3 text-xs text-[#777970]">
          Demonstration Notice: This template runs completely client-side; no message was sent to a live hotel server.
        </p>
        <Button
          variant="secondary"
          size="md"
          className="mt-6"
          onClick={() => setSubmittedName(null)}
        >
          Send Another Note
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#303C32]/16 bg-[#F8F6F0] p-6 sm:p-10"
    >
      <p className="text-[11px] uppercase tracking-[0.2em] text-[#697A64]">
        Concierge & Travel Desk
      </p>
      <h2 className="t7-serif mt-2 text-3xl text-[#303C32]">
        Send a Direct Inquiry
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
            Full Name *
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Henrik Solberg"
            aria-invalid={Boolean(errors.name)}
            className="mt-1.5 w-full border border-[#303C32]/22 bg-[#E9E1D3]/35 px-3.5 py-2.5 text-sm text-[#292C28] focus:border-[#303C32] focus:outline-none"
          />
          {errors.name && (
            <span className="mt-1 block text-xs text-[#9B3B2B]" role="alert">
              {errors.name}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
            Email Address *
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="henrik@example.com"
            aria-invalid={Boolean(errors.email)}
            className="mt-1.5 w-full border border-[#303C32]/22 bg-[#E9E1D3]/35 px-3.5 py-2.5 text-sm text-[#292C28] focus:border-[#303C32] focus:outline-none"
          />
          {errors.email && (
            <span className="mt-1 block text-xs text-[#9B3B2B]" role="alert">
              {errors.email}
            </span>
          )}
        </label>
      </div>

      <label className="mt-5 block">
        <span className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
          Inquiry Subject
        </span>
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1.5 w-full border border-[#303C32]/22 bg-[#E9E1D3]/35 px-3.5 py-2.5 text-sm text-[#292C28] focus:border-[#303C32] focus:outline-none"
        >
          <option>Suite & Seasonal Availability</option>
          <option>Private Rail & Electric Transfer</option>
          <option>Thermal Wellness & Nature Walks</option>
          <option>Intimate Pavilion Celebrations</option>
        </select>
      </label>

      <label className="mt-5 block">
        <span className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
          Message *
        </span>
        <textarea
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your preferred season, arrival logistics, or suite requirements..."
          aria-invalid={Boolean(errors.message)}
          className="mt-1.5 w-full border border-[#303C32]/22 bg-[#E9E1D3]/35 px-3.5 py-2.5 text-sm text-[#292C28] focus:border-[#303C32] focus:outline-none"
        />
        {errors.message && (
          <span className="mt-1 block text-xs text-[#9B3B2B]" role="alert">
            {errors.message}
          </span>
        )}
      </label>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="primary" size="lg">
          Submit Message
        </Button>
        <span className="text-[11px] text-[#777970]">
          Client-side demo validation only.
        </span>
      </div>
    </form>
  );
};
