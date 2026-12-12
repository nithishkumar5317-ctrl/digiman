import {ArrowUpRight, Check} from 'lucide-react';
import {SERVICES, TravelService} from '../data/travelData';

interface ServicesSectionProps {
  selectedServices: string[];
  onToggleService: (serviceTitle: string) => void;
  onEnquireService: (serviceTitle: string) => void;
}

export function ServicesSection({
  selectedServices,
  onToggleService,
  onEnquireService,
}: ServicesSectionProps) {
  return (
    <section id="services" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-slate-200 pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-emerald-900">
              Suggested Travel Services
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              Flexible Journeys Tailored Around Your Plans
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Explore our suggested travel services below. Every offering can be
              adjusted to match your exact route, vehicle preference, group
              size, and travel dates.
            </p>
          </div>

          {selectedServices.length > 0 && (
            <button
              type="button"
              onClick={() => onEnquireService(selectedServices.join(', '))}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
            >
              <span>
                Enquire Selected ({selectedServices.length})
              </span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service: TravelService) => {
            const isSelected = selectedServices.includes(service.title);
            const spanClass = service.featured ? 'lg:col-span-2' : 'lg:col-span-1';

            return (
              <article
                key={service.id}
                className={`${spanClass} flex flex-col justify-between rounded-xl border transition-colors duration-150 p-6 sm:p-7 ${
                  isSelected
                    ? 'border-emerald-800 bg-emerald-50/40'
                    : 'border-slate-200 bg-slate-50/60 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                      <span className="mr-2 font-normal text-emerald-900 tabular-nums">
                        {service.number}.
                      </span>
                      {service.title}
                    </h3>
                    <span className="text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                      {service.subtitle}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {service.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-600">
                    {service.highlights.map((highlight, idx) => (
                      <span key={highlight} className="inline-flex items-center">
                        {idx > 0 && (
                          <span aria-hidden="true" className="mr-3 text-slate-300">
                            ·
                          </span>
                        )}
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4">
                  <button
                    type="button"
                    onClick={() => onToggleService(service.title)}
                    aria-pressed={isSelected}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 ${
                      isSelected
                        ? 'border-emerald-800 bg-emerald-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-900'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    <span>{isSelected ? 'Added to Enquiry' : 'Add to Enquiry'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onEnquireService(service.title)}
                    className="inline-flex min-h-[40px] items-center gap-1 text-sm font-semibold text-emerald-900 transition-colors hover:text-emerald-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 rounded px-1"
                  >
                    <span>Book {service.title}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
