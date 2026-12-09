import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from '../components/Button';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmittedEmail(cleaned);
    setEmail('');
  };

  return (
    <section className="border-b border-[#30251F]/12 bg-[#ECE5D9] py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-6 text-center sm:px-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#928575]">
          09 · The Atelier Journal
        </p>
        <h2 className="t4-serif mt-3 text-3xl font-normal text-[#30251F] sm:text-4xl">
          Receive seasonal batch releases.
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#554B43]">
          Dispatches when limited harvest botanicals arrive in the studio — quiet reading, never daily promotions.
        </p>

        {submittedEmail ? (
          <div className="mx-auto mt-7 max-w-md border border-[#30251F]/22 bg-[#FBF9F5] px-5 py-4 text-left">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#30251F]">
              <Check className="h-4 w-4" />
              <span>Preview Preference Saved</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#554B43]">
              Storefront preview recorded <span className="font-medium text-[#30251F]">{submittedEmail}</span> locally. No live subscription emails are sent from this interactive template.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedEmail(null)}
              className="mt-2.5 text-[10.5px] uppercase tracking-[0.14em] text-[#928575] underline hover:text-[#30251F]"
            >
              Update Address
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            noValidate
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder="name@example.com"
              aria-label="Email address for Atelier Journal"
              className="flex-1 border border-[#30251F]/22 bg-[#FBF9F5] px-4 py-3 text-sm text-[#30251F] placeholder:text-[#8E857C] focus:border-[#30251F] focus:outline-none"
            />
            <Button type="submit" variant="primary" size="lg">
              Subscribe
            </Button>
          </form>
        )}

        {error && (
          <p className="mt-2.5 text-xs text-[#7D3C2C]" role="alert">
            {error}
          </p>
        )}
      </div>
    </section>
  );
};
