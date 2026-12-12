import {useEffect, useState} from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  MapPin,
  MessageCircle,
  PhoneCall,
  XCircle,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  DESTINATIONS,
  SERVICES,
  VehicleCapacityOption,
  buildWhatsAppUrl,
} from '../data/travelData';
import {CoimbatoreMap} from './CoimbatoreMap';

export interface BookingPrefill {
  service?: string;
  destination?: string;
  travelDate?: string;
  vehicleCapacity?: string;
  updateNonce: number;
}

interface ContactBookingSectionProps {
  prefill: BookingPrefill;
  capacities: VehicleCapacityOption[];
}

interface EnquiryState {
  fullName: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
}

interface EnquiryErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  service: string;
  vehicleCapacity: string;
  tripType: string;
  destination: string;
  pickupLocation: string;
  departureDate: string;
  returnDate: string;
  pickupTime: string;
  notes: string;
}

interface BookingErrors {
  fullName?: string;
  phone?: string;
  service?: string;
  destination?: string;
  pickupLocation?: string;
  departureDate?: string;
}

export function ContactBookingSection({
  prefill,
  capacities,
}: ContactBookingSectionProps) {
  // 1. Trip Enquiry Form State
  const [enquiry, setEnquiry] = useState<EnquiryState>({
    fullName: '',
    phone: '',
    email: '',
    topic: 'General Travel & Route Enquiry',
    message: '',
  });
  const [enquiryErrors, setEnquiryErrors] = useState<EnquiryErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<EnquiryState | null>(
    null
  );

  // 2. Book Your Trip Form State (below Trip Enquiry Form)
  const [booking, setBooking] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    service: SERVICES[0].title,
    vehicleCapacity: capacities[0]?.capacityLabel ?? '4 Seater',
    tripType: 'Round Trip',
    destination: DESTINATIONS[0].name,
    pickupLocation: 'Coimbatore',
    departureDate: '',
    returnDate: '',
    pickupTime: '08:00',
    notes: '',
  });
  const [bookingErrors, setBookingErrors] = useState<BookingErrors>({});
  const [submittedBooking, setSubmittedBooking] =
    useState<BookingFormState | null>(null);

  useEffect(() => {
    if (prefill.updateNonce === 0) {
      return;
    }
    setSubmittedBooking(null);
    setBooking((prev) => ({
      ...prev,
      service: prefill.service ?? prev.service,
      destination: prefill.destination ?? prev.destination,
      departureDate: prefill.travelDate ?? prev.departureDate,
      vehicleCapacity: prefill.vehicleCapacity ?? prev.vehicleCapacity,
    }));
  }, [prefill]);

  const selectedCapacityInfo = capacities.find(
    (c) => c.capacityLabel === booking.vehicleCapacity
  );

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: EnquiryErrors = {};
    if (enquiry.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your name.';
    }
    if (enquiry.phone.replace(/\D/g, '').length < 10) {
      errs.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (
      enquiry.email.trim().length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email.trim())
    ) {
      errs.email = 'Please enter a valid email address or leave this blank.';
    }
    if (enquiry.message.trim().length < 5) {
      errs.message = 'Please enter a brief enquiry message.';
    }
    setEnquiryErrors(errs);
    if (Object.keys(errs).length > 0) {
      return;
    }
    setSubmittedEnquiry({...enquiry});
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: BookingErrors = {};
    if (booking.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    if (booking.phone.replace(/\D/g, '').length < 10) {
      errs.phone = 'Please enter a valid 10-digit mobile or WhatsApp number.';
    }
    if (!booking.service.trim()) {
      errs.service = 'Please select a service.';
    }
    if (!booking.destination.trim()) {
      errs.destination = 'Please enter your destination.';
    }
    if (!booking.pickupLocation.trim()) {
      errs.pickupLocation = 'Please enter your pickup area in Coimbatore.';
    }
    if (!booking.departureDate) {
      errs.departureDate = 'Please select your departure date.';
    }
    setBookingErrors(errs);
    if (Object.keys(errs).length > 0) {
      return;
    }
    setSubmittedBooking({...booking});
  };

  const quickWhatsAppMessage =
    'Hello Digiman Travels Agency, I would like to enquire about booking a trip from Coimbatore.';

  const buildEnquiryWhatsApp = (data: EnquiryState) =>
    [
      `Hello ${BUSINESS_INFO.name}, I have a travel enquiry:`,
      `Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
      data.email.trim() ? `Email: ${data.email.trim()}` : null,
      `Topic: ${data.topic}`,
      `Message: ${data.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

  const buildBookingWhatsApp = (data: BookingFormState) =>
    [
      `Hello ${BUSINESS_INFO.name}, I would like to book a trip:`,
      `Name: ${data.fullName.trim()}`,
      `Phone: ${data.phone.trim()}`,
      `Service: ${data.service}`,
      `Vehicle Capacity: ${data.vehicleCapacity}`,
      `Trip Type: ${data.tripType}`,
      `Pickup: ${data.pickupLocation.trim()}`,
      `Destination: ${data.destination.trim()}`,
      `Departure Date: ${data.departureDate}`,
      data.pickupTime ? `Pickup Time: ${data.pickupTime}` : null,
      data.returnDate ? `Return Date: ${data.returnDate}` : null,
      data.notes.trim() ? `Notes: ${data.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  return (
    <section
      id="contact"
      className="border-t border-slate-200/80 bg-slate-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-emerald-900">
            Contact &amp; Booking
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
            Enquire or Book Your Trip From Coimbatore
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Call directly, message on WhatsApp, submit a general trip enquiry,
            or complete the Book Your Trip form below to reserve your vehicle.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Contact + Google Map */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
              <h3 className="text-lg font-semibold text-slate-900">
                Direct Travel Desk
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Speak directly with {BUSINESS_INFO.name} for immediate bookings
                and route assistance.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex min-h-[56px] items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 transition-colors hover:border-emerald-800 hover:bg-emerald-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
                >
                  <PhoneCall
                    className="h-5 w-5 shrink-0 text-emerald-900"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block text-xs font-medium text-slate-500">
                      Click to Call
                    </span>
                    <span className="block truncate text-sm font-semibold text-slate-900 tabular-nums">
                      {BUSINESS_INFO.phoneDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={buildWhatsAppUrl(quickWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[56px] items-center gap-3 rounded-lg bg-emerald-900 px-4 py-3 text-white transition-colors hover:bg-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="block text-xs font-medium text-emerald-100">
                      WhatsApp Enquiry
                    </span>
                    <span className="block truncate text-sm font-semibold">
                      Chat on WhatsApp
                    </span>
                  </div>
                </a>
              </div>

              <div className="mt-5 flex items-start gap-3 border-t border-slate-100 pt-5 text-sm text-slate-600">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-900"
                  aria-hidden="true"
                />
                <div>
                  <span className="font-semibold text-slate-900">
                    Service Base:
                  </span>{' '}
                  {BUSINESS_INFO.location}
                </div>
              </div>
            </div>

            <CoimbatoreMap />
          </div>

          {/* Right Column: Trip Enquiry Form + Book Your Trip Form below it */}
          <div className="flex flex-col gap-8 lg:col-span-7">
            {/* 1. Trip Enquiry Form */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              {submittedEnquiry ? (
                <div role="status" aria-live="polite" className="space-y-5">
                  <div className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-800"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-semibold">
                        Enquiry Ready to Send
                      </h3>
                      <p className="mt-1 text-sm text-emerald-900/90">
                        Thank you, {submittedEnquiry.fullName}. Send your
                        enquiry directly on WhatsApp or call us for assistance.
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-slate-100 rounded-lg border border-slate-200 text-sm">
                    <div className="flex justify-between gap-4 px-4 py-3">
                      <dt className="text-slate-500">Topic</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {submittedEnquiry.topic}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-3">
                      <dt className="text-slate-500">Contact</dt>
                      <dd className="font-medium text-slate-900 tabular-nums text-right">
                        {submittedEnquiry.phone}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(
                        buildEnquiryWhatsApp(submittedEnquiry)
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Enquiry on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedEnquiry(null);
                        setEnquiry((prev) => ({...prev, message: ''}));
                      }}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleEnquirySubmit}
                  noValidate
                  className="space-y-4"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      01. Trip Enquiry Form
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Have a question about routes, sightseeing stops, or
                      custom packages? Ask us here first.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        type="text"
                        required
                        value={enquiry.fullName}
                        onChange={(e) =>
                          setEnquiry({...enquiry, fullName: e.target.value})
                        }
                        placeholder="Your name"
                        aria-invalid={Boolean(enquiryErrors.fullName)}
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                      {enquiryErrors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{enquiryErrors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        required
                        value={enquiry.phone}
                        onChange={(e) =>
                          setEnquiry({...enquiry, phone: e.target.value})
                        }
                        placeholder="+91 98XXXXXXXX"
                        aria-invalid={Boolean(enquiryErrors.phone)}
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 tabular-nums focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                      {enquiryErrors.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{enquiryErrors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-topic"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Enquiry Topic
                      </label>
                      <select
                        id="enquiry-topic"
                        value={enquiry.topic}
                        onChange={(e) =>
                          setEnquiry({...enquiry, topic: e.target.value})
                        }
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      >
                        <option value="General Travel & Route Enquiry">
                          General Travel &amp; Route Enquiry
                        </option>
                        <option value="Customized Tour Package">
                          Customized Tour Package
                        </option>
                        <option value="Group & Family Travel Planning">
                          Group &amp; Family Travel Planning
                        </option>
                        <option value="Airport Pickup Timing">
                          Airport Pickup Timing
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="enquiry-email"
                        type="email"
                        value={enquiry.email}
                        onChange={(e) =>
                          setEnquiry({...enquiry, email: e.target.value})
                        }
                        placeholder="you@example.com"
                        aria-invalid={Boolean(enquiryErrors.email)}
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                      {enquiryErrors.email && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{enquiryErrors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Your Question or Enquiry *
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={3}
                      required
                      value={enquiry.message}
                      onChange={(e) =>
                        setEnquiry({...enquiry, message: e.target.value})
                      }
                      placeholder="Ask about routes, sightseeing stops, travel duration, or customized itineraries..."
                      aria-invalid={Boolean(enquiryErrors.message)}
                      className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                    />
                    {enquiryErrors.message && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{enquiryErrors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-slate-900 bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
                  >
                    Send Trip Enquiry
                  </button>
                </form>
              )}
            </div>

            {/* 2. Book Your Trip Form (Directly Below Trip Enquiry Form) */}
            <div
              id="book-your-trip"
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              {submittedBooking ? (
                <div role="status" aria-live="polite" className="space-y-6">
                  <div className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-800"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-base font-semibold">
                        Trip Booking Request Prepared
                      </h3>
                      <p className="mt-1 text-sm text-emerald-900/90">
                        Thank you, {submittedBooking.fullName}. Send your
                        complete booking details directly on WhatsApp or call
                        our travel desk to confirm your vehicle.
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-slate-100 rounded-lg border border-slate-200 text-sm">
                    <div className="flex justify-between gap-4 px-4 py-3">
                      <dt className="text-slate-500">Service</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {submittedBooking.service}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-3">
                      <dt className="text-slate-500">Vehicle Capacity</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {submittedBooking.vehicleCapacity}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-3">
                      <dt className="text-slate-500">Trip Type</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {submittedBooking.tripType}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-3">
                      <dt className="text-slate-500">Route</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {submittedBooking.pickupLocation} to{' '}
                        {submittedBooking.destination}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4 px-4 py-3">
                      <dt className="text-slate-500">Departure</dt>
                      <dd className="font-medium text-slate-900 tabular-nums text-right">
                        {submittedBooking.departureDate}
                        {submittedBooking.pickupTime
                          ? ` · ${submittedBooking.pickupTime}`
                          : ''}
                      </dd>
                    </div>
                    {submittedBooking.returnDate && (
                      <div className="flex justify-between gap-4 px-4 py-3">
                        <dt className="text-slate-500">Return Date</dt>
                        <dd className="font-medium text-slate-900 tabular-nums text-right">
                          {submittedBooking.returnDate}
                        </dd>
                      </div>
                    )}
                    <div className="flex justify-between gap-4 px-4 py-3">
                      <dt className="text-slate-500">Contact Number</dt>
                      <dd className="font-medium text-slate-900 tabular-nums text-right">
                        {submittedBooking.phone}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(
                        buildBookingWhatsApp(submittedBooking)
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Confirm Booking on WhatsApp</span>
                    </a>

                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
                    >
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                      <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedBooking(null);
                      setBookingErrors({});
                    }}
                    className="text-xs font-semibold text-slate-600 underline underline-offset-4 hover:text-slate-900 cursor-pointer"
                  >
                    Modify or submit another booking
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleBookingSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        02. Book Your Trip Form
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Select your vehicle capacity, pickup details, and travel
                        dates to request your booking.
                      </p>
                    </div>
                    <Calendar
                      className="mt-1 h-5 w-5 shrink-0 text-emerald-900"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={booking.fullName}
                        onChange={(e) =>
                          setBooking({...booking, fullName: e.target.value})
                        }
                        placeholder="Passenger name"
                        aria-invalid={Boolean(bookingErrors.fullName)}
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                      {bookingErrors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{bookingErrors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Mobile / WhatsApp Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={booking.phone}
                        onChange={(e) =>
                          setBooking({...booking, phone: e.target.value})
                        }
                        placeholder="+91 98XXXXXXXX"
                        aria-invalid={Boolean(bookingErrors.phone)}
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 tabular-nums focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                      {bookingErrors.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{bookingErrors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Service Type *
                      </label>
                      <input
                        id="booking-service"
                        type="text"
                        list="booking-service-options"
                        value={booking.service}
                        onChange={(e) =>
                          setBooking({...booking, service: e.target.value})
                        }
                        aria-invalid={Boolean(bookingErrors.service)}
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                      <datalist id="booking-service-options">
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title} />
                        ))}
                      </datalist>
                      {bookingErrors.service && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{bookingErrors.service}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-capacity"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Vehicle Capacity *
                      </label>
                      <select
                        id="booking-capacity"
                        value={booking.vehicleCapacity}
                        onChange={(e) =>
                          setBooking({
                            ...booking,
                            vehicleCapacity: e.target.value,
                          })
                        }
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      >
                        {capacities.map((cap) => (
                          <option key={cap.id} value={cap.capacityLabel}>
                            {cap.capacityLabel} —{' '}
                            {cap.available ? 'Available' : 'Not Available'}
                          </option>
                        ))}
                      </select>
                      {selectedCapacityInfo && (
                        <p
                          className={`mt-1.5 flex items-center gap-1.5 text-xs font-medium ${
                            selectedCapacityInfo.available
                              ? 'text-emerald-900'
                              : 'text-amber-900'
                          }`}
                        >
                          {selectedCapacityInfo.available ? (
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <XCircle
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span>
                            {selectedCapacityInfo.capacityLabel}:{' '}
                            {selectedCapacityInfo.available
                              ? 'Currently available for booking'
                              : 'Currently marked unavailable — submit to request next slot'}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="booking-trip-type"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Trip Type
                      </label>
                      <select
                        id="booking-trip-type"
                        value={booking.tripType}
                        onChange={(e) =>
                          setBooking({...booking, tripType: e.target.value})
                        }
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      >
                        <option value="One-Way Trip">One-Way Trip</option>
                        <option value="Round Trip">Round Trip</option>
                        <option value="Multi-Day Tour Package">
                          Multi-Day Tour Package
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-pickup"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Pickup Area *
                      </label>
                      <input
                        id="booking-pickup"
                        type="text"
                        required
                        value={booking.pickupLocation}
                        onChange={(e) =>
                          setBooking({
                            ...booking,
                            pickupLocation: e.target.value,
                          })
                        }
                        placeholder="Area in Coimbatore"
                        aria-invalid={Boolean(bookingErrors.pickupLocation)}
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                      {bookingErrors.pickupLocation && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{bookingErrors.pickupLocation}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-destination"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Destination *
                      </label>
                      <input
                        id="booking-destination"
                        type="text"
                        list="booking-destination-options"
                        required
                        value={booking.destination}
                        onChange={(e) =>
                          setBooking({...booking, destination: e.target.value})
                        }
                        placeholder="e.g., Ooty & Coonoor"
                        aria-invalid={Boolean(bookingErrors.destination)}
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                      <datalist id="booking-destination-options">
                        <option value="Coimbatore Local" />
                        <option value="Coimbatore Airport" />
                        {DESTINATIONS.map((d) => (
                          <option key={d.id} value={d.name} />
                        ))}
                      </datalist>
                      {bookingErrors.destination && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{bookingErrors.destination}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="booking-departure-date"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Departure Date *
                      </label>
                      <input
                        id="booking-departure-date"
                        type="date"
                        required
                        value={booking.departureDate}
                        onChange={(e) =>
                          setBooking({
                            ...booking,
                            departureDate: e.target.value,
                          })
                        }
                        aria-invalid={Boolean(bookingErrors.departureDate)}
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                      {bookingErrors.departureDate && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{bookingErrors.departureDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-pickup-time"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Pickup Time
                      </label>
                      <input
                        id="booking-pickup-time"
                        type="time"
                        value={booking.pickupTime}
                        onChange={(e) =>
                          setBooking({...booking, pickupTime: e.target.value})
                        }
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-return-date"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Return Date (Optional)
                      </label>
                      <input
                        id="booking-return-date"
                        type="date"
                        value={booking.returnDate}
                        onChange={(e) =>
                          setBooking({...booking, returnDate: e.target.value})
                        }
                        className="mt-1.5 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Special Instructions (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={booking.notes}
                      onChange={(e) =>
                        setBooking({...booking, notes: e.target.value})
                      }
                      placeholder="Flight number, luggage details, child seat, or intermediate stopovers..."
                      className="mt-1.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-emerald-900 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-emerald-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
                  >
                    Book Your Trip
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
