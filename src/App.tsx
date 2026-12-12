import {useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {AdminSection} from './components/AdminSection';
import {
  BookingPrefill,
  ContactBookingSection,
} from './components/ContactBookingSection';
import {DestinationsSection} from './components/DestinationsSection';
import {Footer} from './components/Footer';
import {HeroSection, QuickTripDraft} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ServicesSection} from './components/ServicesSection';
import {VehicleAvailabilitySection} from './components/VehicleAvailabilitySection';
import {
  DEFAULT_VEHICLE_CAPACITIES,
  VehicleCapacityOption,
} from './data/travelData';

const STORAGE_FLEET_KEY = 'digiman_vehicle_capacities_v1';

function loadSavedCapacities(): VehicleCapacityOption[] {
  try {
    const raw = localStorage.getItem(STORAGE_FLEET_KEY);
    if (!raw) {
      return DEFAULT_VEHICLE_CAPACITIES;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Ignore storage read errors and fall back to defaults
  }
  return DEFAULT_VEHICLE_CAPACITIES;
}

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [capacities, setCapacities] = useState<VehicleCapacityOption[]>(
    loadSavedCapacities
  );
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({
    updateNonce: 0,
  });

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FLEET_KEY, JSON.stringify(capacities));
    } catch {
      // Ignore storage write errors
    }
  }, [capacities]);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const scrollToBooking = () => scrollToElement('book-your-trip');
  const scrollToContact = () => scrollToElement('contact');

  const handleToggleService = (serviceTitle: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceTitle)
        ? prev.filter((item) => item !== serviceTitle)
        : [...prev, serviceTitle]
    );
  };

  const handleEnquireService = (serviceValue: string) => {
    setBookingPrefill((prev) => ({
      ...prev,
      service: serviceValue,
      updateNonce: prev.updateNonce + 1,
    }));
    scrollToBooking();
  };

  const handleSelectCapacity = (capacityLabel: string) => {
    setBookingPrefill((prev) => ({
      ...prev,
      vehicleCapacity: capacityLabel,
      updateNonce: prev.updateNonce + 1,
    }));
    scrollToBooking();
  };

  const handleSelectDestination = (destinationName: string) => {
    setBookingPrefill((prev) => ({
      ...prev,
      destination: destinationName,
      service: prev.service ?? 'Outstation Trips',
      updateNonce: prev.updateNonce + 1,
    }));
    scrollToBooking();
  };

  const handleQuickStart = (draft: QuickTripDraft) => {
    setBookingPrefill((prev) => ({
      service: draft.service,
      destination: draft.destination,
      travelDate: draft.travelDate,
      vehicleCapacity: prev.vehicleCapacity,
      updateNonce: prev.updateNonce + 1,
    }));
    scrollToBooking();
  };

  const handleToggleAvailability = (id: string) => {
    setCapacities((prev) =>
      prev.map((item) =>
        item.id === id ? {...item, available: !item.available} : item
      )
    );
  };

  const handleAddCapacity = (item: VehicleCapacityOption) => {
    setCapacities((prev) => [...prev, item]);
  };

  const handleRemoveCapacity = (id: string) => {
    setCapacities((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onBookClick={scrollToBooking} />

      <main>
        <HeroSection
          onBookClick={scrollToBooking}
          onContactClick={scrollToContact}
          onQuickStart={handleQuickStart}
        />

        <ServicesSection
          selectedServices={selectedServices}
          onToggleService={handleToggleService}
          onEnquireService={handleEnquireService}
        />

        <VehicleAvailabilitySection
          capacities={capacities}
          onSelectCapacity={handleSelectCapacity}
        />

        <DestinationsSection onSelectDestination={handleSelectDestination} />

        <AboutSection onBookClick={scrollToBooking} />

        <ContactBookingSection
          prefill={bookingPrefill}
          capacities={capacities}
        />

        <AdminSection
          capacities={capacities}
          onToggleAvailability={handleToggleAvailability}
          onAddCapacity={handleAddCapacity}
          onRemoveCapacity={handleRemoveCapacity}
        />
      </main>

      <Footer />
    </div>
  );
}
