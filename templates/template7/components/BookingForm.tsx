import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { AETHER_ROOMS, type RoomSlug } from '../data/resortData';
import { Button } from './Button';

export interface BookingFormProps {
  initialRoomSlug?: RoomSlug;
  initialNote?: string;
}

interface FieldErrors {
  guestName?: string;
  email?: string;
  phone?: string;
  checkIn?: string;
  checkOut?: string;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  initialRoomSlug = 'garden-suite',
  initialNote = '',
}) => {
  const [guestName, setGuestName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('2026-12-18');
  const [checkOut, setCheckOut] = useState('2026-12-21');
  const [adults, setAdults] = useState('2');
  const [childrenCount, setChildrenCount] = useState('0');
  const [preferredRoom, setPreferredRoom] = useState<string>(initialRoomSlug);
  const [specialRequests, setSpecialRequests] = useState(initialNote);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [confirmed, setConfirmed] = useState<{
    guestName: string;
    roomName: string;
    checkIn: string;
    checkOut: string;
    nights: number;
    adults: string;
    childrenCount: string;
  } | null>(null);

  useEffect(() => {
    setPreferredRoom(initialRoomSlug);
  }, [initialRoomSlug]);

  useEffect(() => {
    if (initialNote) setSpecialRequests(initialNote);
  }, [initialNote]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!guestName.trim()) {
      next.guestName = 'Please enter the primary guest name.';
    }
    if (!email.trim()) {
      next.email = 'Please provide an email address for inquiry notes.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email format (e.g. guest@example.com).';
    }
    if (!phone.trim() || phone.trim().length < 7) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!checkIn) {
      next.checkIn = 'Please select a preferred check-in date.';
    }
    if (!checkOut) {
      next.checkOut = 'Please select a preferred check-out date.';
    } else if (checkIn && new Date(checkOut) <= new Date(checkIn)) {
      next.checkOut = 'Check-out date must be after the check-in date.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fieldErrors = validate();
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    const startMs = new Date(checkIn).getTime();
    const endMs = new Date(checkOut).getTime();
    const nights = Math.max(1, Math.round((endMs - startMs) / (1000 * 60 * 60 * 24)));
    const matchedRoom =
      AETHER_ROOMS.find((r) => r.slug === preferredRoom)?.name ?? 'Garden Suite';

    setErrors({});
    setConfirmed({
      guestName: guestName.trim(),
      roomName: matchedRoom,
      checkIn,
      checkOut,
      nights,
      adults,
      childrenCount,
    });
  };

  if (confirmed) {
    return (
      <div className="border border-[#303C32]/25 bg-[#F8F6F0] p-7 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#697A64]">
          <Check className="h-4 w-4" />
          <span>Local Inquiry Validated (Demo Preview)</span>
        </div>

        <h3 className="t7-serif mt-3 text-3xl text-[#303C32]">
          Stay inquiry prepared for {confirmed.guestName}.
        </h3>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#303C32]/14 py-5 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
              Preferred Sanctuary
            </dt>
            <dd className="mt-1 font-medium text-[#303C32]">{confirmed.roomName}</dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
              Party Size
            </dt>
            <dd className="t7-tabular mt-1 font-medium text-[#303C32]">
              {confirmed.adults} Adults · {confirmed.childrenCount} Children
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
              Dates
            </dt>
            <dd className="t7-tabular mt-1 font-medium text-[#303C32]">
              {confirmed.checkIn} to {confirmed.checkOut}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
              Duration
            </dt>
            <dd className="t7-tabular mt-1 font-medium text-[#303C32]">
              {confirmed.nights} {confirmed.nights === 1 ? 'Night' : 'Nights'}
            </dd>
          </div>
        </dl>

        <p className="mt-4 text-xs leading-relaxed text-[#777970]">
          Frontend Demonstration Notice: No live room booking or payment was processed, and real-time property availability has not been verified.
        </p>

        <Button
          variant="secondary"
          size="md"
          className="mt-6"
          onClick={() => setConfirmed(null)}
        >
          Edit Stay Inquiry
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
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
            Guest Name *
          </span>
          <input
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Clara Lindqvist"
            aria-invalid={Boolean(errors.guestName)}
            className="mt-1.5 w-full border border-[#303C32]/22 bg-[#E9E1D3]/35 px-3.5 py-2.5 text-sm text-[#292C28] focus:border-[#303C32] focus:outline-none"
          />
          {errors.guestName && (
            <span className="mt-1 block text-xs text-[#9B3B2B]" role="alert">
              {errors.guestName}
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
            placeholder="clara@example.com"
            aria-invalid={Boolean(errors.email)}
            className="mt-1.5 w-full border border-[#303C32]/22 bg-[#E9E1D3]/35 px-3.5 py-2.5 text-sm text-[#292C28] focus:border-[#303C32] focus:outline-none"
          />
          {errors.email && (
            <span className="mt-1 block text-xs text-[#9B3B2B]" role="alert">
              {errors.email}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
            Phone Number *
          </span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+41 81 555 01 99"
            aria-invalid={Boolean(errors.phone)}
            className="mt-1.5 w-full border border-[#303C32]/22 bg-[#E9E1D3]/35 px-3.5 py-2.5 text-sm text-[#292C28] focus:border-[#303C32] focus:outline-none"
          />
          {errors.phone && (
            <span className="mt-1 block text-xs text-[#9B3B2B]" role="alert">
              {errors.phone}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
            Preferred Suite *
          </span>
          <select
            value={preferredRoom}
            onChange={(e) => setPreferredRoom(e.target.value)}
            className="mt-1.5 w-full border border-[#303C32]/22 bg-[#E9E1D3]/35 px-3.5 py-2.5 text-sm text-[#292C28] focus:border-[#303C32] focus:outline-none"
          >
            {AETHER_ROOMS.map((room) => (
              <option key={room.slug} value={room.slug}>
                {room.name} (From ${room.nightlyRate}/night)
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
            Check-In Date *
          </span>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            aria-invalid={Boolean(errors.checkIn)}
            className="t7-tabular mt-1.5 w-full border border-[#303C32]/22 bg-[#E9E1D3]/35 px-3.5 py-2.5 text-sm text-[#292C28] focus:border-[#303C32] focus:outline-none"
          />
          {errors.checkIn && (
            <span className="mt-1 block text-xs text-[#9B3B2B]" role="alert">
              {errors.checkIn}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
            Check-Out Date *
          </span>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            aria-invalid={Boolean(errors.checkOut)}
            className="t7-tabular mt-1.5 w-full border border-[#303C32]/22 bg-[#E9E1D3]/35 px-3.5 py-2.5 text-sm text-[#292C28] focus:border-[#303C32] focus:outline-none"
          />
          {errors.checkOut && (
            <span className="mt-1 block text-xs text-[#9B3B2B]" role="alert">
              {errors.checkOut}
            </span>
          )}
        </label>

        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
            Adults *
          </span>
          <select
            value={adults}
            onChange={(e) => setAdults(e.target.value)}
            className="t7-tabular mt-1.5 w-full border border-[#303C32]/22 bg-[#E9E1D3]/35 px-3.5 py-2.5 text-sm text-[#292C28] focus:border-[#303C32] focus:outline-none"
          >
            <option value="1">1 Adult</option>
            <option value="2">2 Adults</option>
            <option value="3">3 Adults</option>
            <option value="4">4 Adults</option>
          </select>
        </label>

        <label className="block">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
            Children
          </span>
          <select
            value={childrenCount}
            onChange={(e) => setChildrenCount(e.target.value)}
            className="t7-tabular mt-1.5 w-full border border-[#303C32]/22 bg-[#E9E1D3]/35 px-3.5 py-2.5 text-sm text-[#292C28] focus:border-[#303C32] focus:outline-none"
          >
            <option value="0">0 Children</option>
            <option value="1">1 Child</option>
            <option value="2">2 Children</option>
          </select>
        </label>
      </div>

      <label className="mt-5 block">
        <span className="text-[11px] uppercase tracking-[0.16em] text-[#777970]">
          Special Requests or Experience Notes
        </span>
        <textarea
          rows={4}
          value={specialRequests}
          onChange={(e) => setSpecialRequests(e.target.value)}
          placeholder="Electric rail transfer timing, allergy notes, or private thermal courtyard preferences..."
          className="mt-1.5 w-full border border-[#303C32]/22 bg-[#E9E1D3]/35 px-3.5 py-2.5 text-sm text-[#292C28] focus:border-[#303C32] focus:outline-none"
        />
      </label>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="primary" size="lg">
          Submit Stay Inquiry
        </Button>
        <span className="text-[11px] text-[#777970]">
          Frontend demonstration — no live booking submitted.
        </span>
      </div>
    </form>
  );
};
