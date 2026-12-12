import {useState} from 'react';
import {ArrowRight, PhoneCall} from 'lucide-react';
import {BUSINESS_INFO, DESTINATIONS, SERVICES} from '../data/travelData';

export interface QuickTripDraft {
  service: string;
  destination: string;
  travelDate: string;
}

interface HeroSectionProps {
  onBookClick: () => void;
  onContactClick: () => void;
  onQuickStart: (draft: QuickTripDraft) => void;
}

export function HeroSection({
  onBookClick,
  onContactClick,
  onQuickStart,
}: HeroSectionProps) {
  const [heroImageError, setHeroImageError] = useState(false);
  const [service, setService] = useState(SERVICES[0].title);
  const [destination, setDestination] = useState(DESTINATIONS[0].name);
  const [travelDate, setTravelDate] = useState('');

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickStart({service, destination, travelDate});
  };

  return (
    <section id="top" className="bg-slate-50 border-b border-slate-200/80">
      {/* Main Hero Frame */}
      <div className="relative overflow-hidden bg-slate-900">
        {!heroImageError ? (
          <img
            src="/src/assets/images/hero_nilgiris_journey_1797092919478.jpg"
            alt="Scenic winding road through green tea plantations in the Nilgiri mountains near Coimbatore"
            referrerPolicy="no-referrer"
            onError={() => setHeroImageError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-emerald-950 via-slate-900 to-slate-950"
          />
        )}

        {/* Measured contrast scrim for WCAG AA text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/35"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-medium tracking-wide text-emerald-200">
              <span>{BUSINESS_INFO.location}</span>
              <span aria-hidden="true" className="mx-2 text-emerald-300/70">
                ·
              </span>
              <span>Local &amp; Outstation Travel</span>
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              Comfortable Journeys Across Coimbatore and South India
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-100/90 sm:text-lg">
              Digiman Travels Agency arranges dependable cab bookings, punctual
              airport transfers, family holidays, and customized tour packages
              from Coimbatore.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-600 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                <span>Book Your Trip</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-white/40 bg-slate-950/45 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/15 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              >
                Contact Us
              </button>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center gap-2 px-2 text-sm font-medium text-emerald-100 transition-colors hover:text-white tabular-nums whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
              >
                <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Quick Trip Starter Strip below Hero */}
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <form
          onSubmit={handleQuickSubmit}
          aria-label="Quick trip enquiry starter"
          className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4 lg:items-end lg:p-5"
        >
          <div>
            <label
              htmlFor="quick-service"
              className="block text-xs font-semibold tracking-wide text-slate-600"
            >
              Travel Service
            </label>
            <select
              id="quick-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
            >
              {SERVICES.map((item) => (
                <option key={item.id} value={item.title}>
                  {item.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="quick-destination"
              className="block text-xs font-semibold tracking-wide text-slate-600"
            >
              Popular Destination
            </label>
            <select
              id="quick-destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
            >
              <option value="Coimbatore Local">Coimbatore Local</option>
              <option value="Coimbatore Airport">Coimbatore Airport</option>
              {DESTINATIONS.map((dest) => (
                <option key={dest.id} value={dest.name}>
                  {dest.name}
                </option>
              ))}
              <option value="Custom Route">Custom South India Route</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="quick-date"
              className="block text-xs font-semibold tracking-wide text-slate-600"
            >
              Preferred Date
            </label>
            <input
              id="quick-date"
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
            />
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-900 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
          >
            <span>Continue to Booking</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      </div>
    </section>
  );
}
