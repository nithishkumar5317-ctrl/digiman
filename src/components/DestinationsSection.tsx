import {useState} from 'react';
import {ArrowRight, Compass} from 'lucide-react';
import {
  DESTINATIONS,
  Destination,
  DestinationCategory,
} from '../data/travelData';

interface DestinationsSectionProps {
  onSelectDestination: (destinationName: string) => void;
}

const CATEGORIES: DestinationCategory[] = [
  'All',
  'Hill Stations',
  'Heritage & Temples',
  'Scenic Escapes',
];

export function DestinationsSection({onSelectDestination}: DestinationsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<DestinationCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredDestinations =
    activeCategory === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((dest) => dest.category === activeCategory);

  const photoDestinations = filteredDestinations.filter((dest) => Boolean(dest.image));
  const circuitDestinations = filteredDestinations.filter((dest) => !dest.image);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({...prev, [id]: true}));
  };

  return (
    <section
      id="destinations"
      className="border-t border-slate-200/80 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-emerald-900">
              Tamil Nadu &amp; South India
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              Popular Destinations From Coimbatore
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              From misty Nilgiri tea hills to heritage temple cities and coastal
              pilgrimage circuits, plan your outstation journey with relaxed,
              customizable pacing.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="group"
            aria-label="Filter destinations by region type"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 ${
                    active
                      ? 'bg-emerald-900 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Photographic Destination Cards */}
        {photoDestinations.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {photoDestinations.map((dest: Destination) => {
              const hasFailed = failedImages[dest.id];
              return (
                <article
                  key={dest.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    {!hasFailed && dest.image ? (
                      <img
                        src={dest.image}
                        alt={dest.imageAlt ?? dest.name}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(dest.id)}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-emerald-950 via-slate-800 to-slate-900 p-6 text-center text-white">
                        <Compass className="h-8 w-8 text-emerald-300" aria-hidden="true" />
                        <p className="mt-3 font-display text-xl font-semibold">
                          {dest.name}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                        <span>{dest.region}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{dest.distanceFromCoimbatore}</span>
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-900">
                        {dest.name}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {dest.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectDestination(dest.name)}
                        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-emerald-900 transition-colors hover:text-emerald-700 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 rounded px-1"
                      >
                        <span>Plan Trip to {dest.name}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Additional South India Circuits (Typographic Route Cards) */}
        {circuitDestinations.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {circuitDestinations.map((dest: Destination) => (
              <article
                key={dest.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span>{dest.region}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{dest.distanceFromCoimbatore}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-slate-900">
                    {dest.name}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {dest.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectDestination(dest.name)}
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-emerald-900 transition-colors hover:text-emerald-700 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 rounded px-1"
                  >
                    <span>Plan Trip to {dest.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
