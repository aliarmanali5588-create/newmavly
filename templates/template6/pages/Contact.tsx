import React, { useState } from 'react';
import { Check, Mail, MapPin, Phone } from 'lucide-react';
import { SAFFRON_INFO } from '../data/restaurantData';
import { Button } from '../components/Button';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Private Dining & Salons');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sentName, setSentName] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your full name, email address, and inquiry note.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSentName(name.trim());
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-[#F5F1E8]">
      <section className="border-b border-[#343B2B]/14 bg-[#FFFCF5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#B96F50]">
            Concierge & Hospitality Desk
          </p>
          <h1 className="t6-serif mt-3 text-4xl font-normal text-[#343B2B] sm:text-5xl">
            Visit & Inquiries
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#55564C] sm:text-base">
            Reach our dining room team regarding private harvest buyouts, cellar wine notes, accessibility, or press photography inquiries.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Location & Architectural District Study */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[#343B2B]/16 bg-[#FFFCF5] p-6 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#B96F50]">
                {SAFFRON_INFO.disclaimer}
              </p>
              <h2 className="t6-serif mt-2 text-2xl text-[#343B2B]">
                Saffron Table · Garden Quarter
              </h2>

              <div className="mt-6 space-y-4 text-sm text-[#55564C]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B96F50]" />
                  <div>
                    <p className="font-medium text-[#343B2B]">{SAFFRON_INFO.street}</p>
                    <p>{SAFFRON_INFO.city}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#B96F50]" />
                  <span className="t6-tabular text-[#343B2B]">{SAFFRON_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#B96F50]" />
                  <span className="break-all text-[#343B2B]">{SAFFRON_INFO.email}</span>
                </div>
              </div>

              <div className="mt-6 border-t border-[#343B2B]/12 pt-5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#77766B]">
                  Opening Hours
                </p>
                <div className="mt-3 space-y-2 text-xs">
                  {SAFFRON_INFO.hours.map((item) => (
                    <div key={item.day} className="flex justify-between gap-4">
                      <span className="text-[#343B2B]">{item.day}</span>
                      <span className="t6-tabular text-[#77766B]">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Minimal Architectural Neighborhood Map SVG */}
            <div className="overflow-hidden border border-[#343B2B]/16 bg-[#FFFCF5]">
              <svg
                viewBox="0 0 420 220"
                className="block w-full bg-[#F5F1E8]"
                role="img"
                aria-label="Architectural street plan locating 214 Olive Walk in Garden Quarter"
              >
                <rect width="420" height="220" fill="#EAE4D8" />
                <path d="M0 78 L420 78" stroke="#FFFCF5" strokeWidth="10" />
                <path d="M0 156 L420 156" stroke="#FFFCF5" strokeWidth="8" />
                <path d="M120 0 L120 220" stroke="#FFFCF5" strokeWidth="9" />
                <path d="M286 0 L286 220" stroke="#FFFCF5" strokeWidth="11" />
                <rect x="132" y="90" width="142" height="54" fill="#A5A88E" fillOpacity="0.28" stroke="#343B2B" strokeOpacity="0.25" />
                <circle cx="204" cy="117" r="7" fill="#B96F50" />
                <circle cx="204" cy="117" r="14" fill="none" stroke="#B96F50" strokeOpacity="0.5" />
                <text x="204" y="102" textAnchor="middle" fill="#343B2B" fontSize="10" letterSpacing="2">
                  214 OLIVE WALK
                </text>
                <text x="64" y="72" textAnchor="middle" fill="#77766B" fontSize="8" letterSpacing="1.6">
                  CYPRESS LANE
                </text>
                <text x="286" y="42" textAnchor="middle" fill="#77766B" fontSize="8" letterSpacing="1.6">
                  VERJUS AVE
                </text>
              </svg>
              <div className="border-t border-[#343B2B]/12 px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-[#77766B]">
                Courtyard Arrival · Valet & Garden Entrance
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            {sentName ? (
              <div className="border border-[#343B2B]/25 bg-[#FFFCF5] p-8 sm:p-10">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#343B2B]">
                  <Check className="h-4 w-4 text-[#B96F50]" />
                  <span>Demo Inquiry Validated Locally</span>
                </div>
                <h2 className="t6-serif mt-3 text-3xl text-[#343B2B]">
                  Thank you, {sentName}.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#55564C]">
                  Your message regarding <span className="font-medium text-[#343B2B]">{topic}</span> passed client-side validation cleanly.
                </p>
                <p className="mt-3 border-t border-[#343B2B]/12 pt-3 text-xs text-[#77766B]">
                  Note: This is an interactive frontend template showcase — no message was transmitted over a network or saved to a live server.
                </p>
                <Button
                  variant="secondary"
                  size="md"
                  className="mt-6"
                  onClick={() => setSentName(null)}
                >
                  Send Another Inquiry
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-[#343B2B]/16 bg-[#FFFCF5] p-6 sm:p-10"
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#B96F50]">
                  Direct Concierge Note
                </p>
                <h2 className="t6-serif mt-2 text-3xl text-[#343B2B]">
                  Send an Inquiry
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#77766B]">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Julian Mercer"
                      className="mt-1.5 w-full border border-[#343B2B]/22 bg-[#F5F1E8]/45 px-3.5 py-2.5 text-sm text-[#252622] focus:border-[#343B2B] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#77766B]">
                      Email Address *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="julian@example.com"
                      className="mt-1.5 w-full border border-[#343B2B]/22 bg-[#F5F1E8]/45 px-3.5 py-2.5 text-sm text-[#252622] focus:border-[#343B2B] focus:outline-none"
                    />
                  </label>
                </div>

                <label className="mt-5 block">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#77766B]">
                    Inquiry Topic
                  </span>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full border border-[#343B2B]/22 bg-[#F5F1E8]/45 px-3.5 py-2.5 text-sm text-[#252622] focus:border-[#343B2B] focus:outline-none"
                  >
                    <option>Private Dining & Salons</option>
                    <option>Seasonal Tasting & Allergies</option>
                    <option>Wine & Botanical Pairings</option>
                    <option>Press & Editorial</option>
                  </select>
                </label>

                <label className="mt-5 block">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#77766B]">
                    Message *
                  </span>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Preferred evening, party size, or hospitality question..."
                    className="mt-1.5 w-full border border-[#343B2B]/22 bg-[#F5F1E8]/45 px-3.5 py-2.5 text-sm text-[#252622] focus:border-[#343B2B] focus:outline-none"
                  />
                </label>

                {error && (
                  <p className="mt-3 text-xs text-[#9E462C]" role="alert">
                    {error}
                  </p>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <Button type="submit" variant="primary" size="lg">
                    Submit Concierge Note
                  </Button>
                  <span className="text-[11px] text-[#77766B]">
                    Demo validation only — no data leaves browser.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
