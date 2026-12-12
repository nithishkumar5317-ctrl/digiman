import {useState} from 'react';
import {Car} from 'lucide-react';
import {ABOUT_PILLARS, BUSINESS_INFO} from '../data/travelData';

interface AboutSectionProps {
  onBookClick: () => void;
}

export function AboutSection({onBookClick}: AboutSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="about" className="border-t border-slate-200/80 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative & Pillars */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-wider text-emerald-900">
                About {BUSINESS_INFO.name}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
                Dependable Travel Assistance Rooted in Coimbatore
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Based in {BUSINESS_INFO.location}, {BUSINESS_INFO.name} helps
                families, solo travellers, and groups move smoothly across the
                city and throughout South India. Whether you need a quick
                airport pickup or a multi-day hill-station itinerary, our focus
                remains straightforward: comfortable vehicles, clear planning,
                and attentive support.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-slate-200 pt-8 sm:grid-cols-2">
              {ABOUT_PILLARS.map((pillar, idx) => (
                <div key={pillar.title}>
                  <h3 className="text-base font-semibold text-slate-900">
                    <span className="mr-2 font-normal text-emerald-900 tabular-nums">
                      0{idx + 1}.
                    </span>
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-6">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-800 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
              >
                Plan Your Journey
              </button>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="text-sm font-semibold text-slate-700 transition-colors hover:text-emerald-900 tabular-nums whitespace-nowrap"
              >
                Direct Line: {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          {/* 4:3 Editorial Fleet Photography */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imageFailed ? (
                <img
                  src="/src/assets/images/fleet_coimbatore_touring_1797092919316.jpg"
                  alt="Modern white touring SUV overlooking the green Western Ghats hills near Coimbatore"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-950 to-slate-900 p-8 text-center text-white">
                  <Car className="h-10 w-10 text-emerald-300" aria-hidden="true" />
                  <p className="mt-3 font-display text-xl font-semibold">
                    {BUSINESS_INFO.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">{BUSINESS_INFO.location}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
