import {ArrowRight, CheckCircle2, XCircle} from 'lucide-react';
import {VehicleCapacityOption} from '../data/travelData';

interface VehicleAvailabilitySectionProps {
  capacities: VehicleCapacityOption[];
  onSelectCapacity: (capacityLabel: string, isAvailable: boolean) => void;
}

export function VehicleAvailabilitySection({
  capacities,
  onSelectCapacity,
}: VehicleAvailabilitySectionProps) {
  return (
    <section
      id="fleet"
      className="border-t border-slate-200/80 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl border-b border-slate-200 pb-8">
          <p className="text-xs font-semibold tracking-wider text-emerald-900">
            Vehicle Capacity &amp; Availability
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
            Check Vehicle Availability by Seating Capacity
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Choose the seating capacity suited for your trip—4 seater sedans,
            6 seater SUVs, 7–8 seater MUVs, or 12+ seater group vehicles.
          </p>
        </div>

        {/* Vehicle Capacity Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {capacities.map((item) => (
            <article
              key={item.id}
              className={`flex flex-col justify-between rounded-xl border bg-white p-6 transition-colors duration-150 ${
                item.available ? 'border-slate-200' : 'border-slate-200 bg-slate-50/60'
              }`}
            >
              <div>
                {/* Explicit Status Row (Icon + Text, No Pills, No Pulsing Dots) */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      item.available ? 'text-emerald-900' : 'text-amber-900'
                    }`}
                  >
                    {item.available ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{item.available ? 'Available' : 'Not Available'}</span>
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
                  {item.capacityLabel}
                </h3>

                <p className="mt-1 text-xs font-medium text-slate-500">
                  <span>{item.vehicleClass}</span>
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span className="tabular-nums">{item.passengerRange}</span>
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.idealFor}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectCapacity(item.capacityLabel, item.available)}
                  className={`inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 ${
                    item.available
                      ? 'bg-slate-900 text-white hover:bg-emerald-900'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>
                    {item.available
                      ? `Book ${item.capacityLabel}`
                      : 'Enquire Next Availability'}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
