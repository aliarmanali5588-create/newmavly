import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { Button } from './Button';

const SEATING_TIMES = [
  '5:30 PM',
  '6:00 PM',
  '6:45 PM',
  '7:30 PM',
  '8:15 PM',
  '9:00 PM',
];

export const ReservationForm: React.FC = () => {
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-12-18');
  const [time, setTime] = useState('7:30 PM');
  const [guests, setGuests] = useState('2 Guests');
  const [requests, setRequests] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<{
    name: string;
    date: string;
    time: string;
    guests: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !email.trim() || !phone.trim() || !date.trim()) {
      setError('Please complete your name, email address, phone number, and preferred date.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setConfirmed({
      name: guestName.trim(),
      date,
      time,
      guests,
    });
    setGuestName('');
    setEmail('');
    setPhone('');
    setRequests('');
  };

  if (confirmed) {
    return (
      <div className="border border-[#343B2B]/25 bg-[#FFFCF5] p-7 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#343B2B]">
          <Check className="h-4 w-4 text-[#B96F50]" />
          <span>Demo Reservation Validated Locally</span>
        </div>
        <h3 className="t6-serif mt-3 text-3xl text-[#343B2B]">
          Table summary recorded for {confirmed.name}.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#55564C]">
          Requested seating for <span className="font-medium text-[#343B2B]">{confirmed.guests}</span> on{' '}
          <span className="t6-tabular font-medium text-[#343B2B]">{confirmed.date}</span> at{' '}
          <span className="t6-tabular font-medium text-[#343B2B]">{confirmed.time}</span>.
        </p>
        <p className="mt-3 border-t border-[#343B2B]/12 pt-3 text-xs text-[#77766B]">
          Note: This is an interactive frontend hospitality template demonstration — no live booking was submitted to a real restaurant.
        </p>
        <Button
          variant="secondary"
          size="md"
          className="mt-6"
          onClick={() => setConfirmed(null)}
        >
          Modify Inquiry Details
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#343B2B]/16 bg-[#FFFCF5] p-6 sm:p-10"
      noValidate
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#77766B]">
            Guest Name *
          </span>
          <input
            type="text"
            required
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Elena Vance"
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
            placeholder="elena@example.com"
            className="mt-1.5 w-full border border-[#343B2B]/22 bg-[#F5F1E8]/45 px-3.5 py-2.5 text-sm text-[#252622] focus:border-[#343B2B] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#77766B]">
            Phone Number *
          </span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(415) 555-0142"
            className="mt-1.5 w-full border border-[#343B2B]/22 bg-[#F5F1E8]/45 px-3.5 py-2.5 text-sm text-[#252622] focus:border-[#343B2B] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#77766B]">
            Party Size *
          </span>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="mt-1.5 w-full border border-[#343B2B]/22 bg-[#F5F1E8]/45 px-3.5 py-2.5 text-sm text-[#252622] focus:border-[#343B2B] focus:outline-none"
          >
            <option>1 Guest (Counter)</option>
            <option>2 Guests</option>
            <option>3 Guests</option>
            <option>4 Guests</option>
            <option>5–6 Guests</option>
            <option>Private Salon (8–14 Guests)</option>
          </select>
        </label>

        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#77766B]">
            Preferred Date *
          </span>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="t6-tabular mt-1.5 w-full border border-[#343B2B]/22 bg-[#F5F1E8]/45 px-3.5 py-2.5 text-sm text-[#252622] focus:border-[#343B2B] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#77766B]">
            Preferred Seating Time *
          </span>
          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="t6-tabular mt-1.5 w-full border border-[#343B2B]/22 bg-[#F5F1E8]/45 px-3.5 py-2.5 text-sm text-[#252622] focus:border-[#343B2B] focus:outline-none"
          >
            {SEATING_TIMES.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-5 block">
        <span className="text-[11px] uppercase tracking-[0.16em] text-[#77766B]">
          Dietary Notes or Special Occasion
        </span>
        <textarea
          rows={3}
          value={requests}
          onChange={(e) => setRequests(e.target.value)}
          placeholder="Allergies, tasting pairing preferences, or celebration notes..."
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
          Confirm Reservation Request
        </Button>
        <span className="text-[11px] text-[#77766B]">
          Demo validation only — no real booking submitted.
        </span>
      </div>
    </form>
  );
};
