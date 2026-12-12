import {BUSINESS_INFO, buildWhatsAppUrl} from '../data/travelData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-lg font-semibold text-slate-900">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Travel Agency in {BUSINESS_INFO.location}. Offering cab bookings,
              airport transfers, sightseeing, family journeys, and customized
              South India tour packages.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-12">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-slate-900">
                Explore
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <a href="#services" className="hover:text-emerald-900">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#destinations" className="hover:text-emerald-900">
                    Destinations
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-emerald-900">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-emerald-900">
                    Contact &amp; Booking
                  </a>
                </li>
                <li>
                  <a href="#admin" className="hover:text-emerald-900">
                    Admin Login
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-slate-900">
                Contact
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-medium text-slate-900 hover:text-emerald-900 tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Digiman Travels Agency, I would like to enquire about a trip.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-900"
                  >
                    WhatsApp Enquiry
                  </a>
                </li>
                <li>{BUSINESS_INFO.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>{BUSINESS_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
