export interface TravelService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export type DestinationCategory = 'All' | 'Hill Stations' | 'Heritage & Temples' | 'Scenic Escapes';

export interface Destination {
  id: string;
  name: string;
  region: string;
  category: Exclude<DestinationCategory, 'All'>;
  distanceFromCoimbatore: string;
  description: string;
  image?: string;
  imageAlt?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface VehicleCapacityOption {
  id: string;
  capacityLabel: string;
  vehicleClass: string;
  passengerRange: string;
  idealFor: string;
  available: boolean;
  isCustom?: boolean;
}

export const DEFAULT_VEHICLE_CAPACITIES: VehicleCapacityOption[] = [
  {
    id: '4-seater',
    capacityLabel: '4 Seater',
    vehicleClass: 'Hatchback / Sedan',
    passengerRange: 'Up to 4 Passengers',
    idealFor: 'Airport transfers, Coimbatore city rides, and couple or solo outstation trips.',
    available: true,
  },
  {
    id: '6-seater',
    capacityLabel: '6 Seater',
    vehicleClass: 'Compact MPV / SUV',
    passengerRange: 'Up to 6 Passengers',
    idealFor: 'Comfortable family trips to Ooty, Coonoor, Valparai, and Kodaikanal.',
    available: true,
  },
  {
    id: '7-8-seater',
    capacityLabel: '7–8 Seater',
    vehicleClass: 'Executive MUV',
    passengerRange: '7 to 8 Passengers',
    idealFor: 'Spacious multi-day Tamil Nadu & South India tours with extra luggage room.',
    available: true,
  },
  {
    id: '12-plus-seater',
    capacityLabel: '12+ Seater & More',
    vehicleClass: 'Tempo Traveller / Minibus',
    passengerRange: '12+ Passengers',
    idealFor: 'Group travel, wedding guest transport, college outings, and pilgrim circuits.',
    available: true,
  },
];

export const BUSINESS_INFO = {
  name: 'Digiman Travels Agency',
  phoneDisplay: '+91 6369127323',
  phoneHref: 'tel:+916369127323',
  whatsappNumber: '916369127323',
  location: 'Coimbatore, Tamil Nadu, India',
  coimbatoreCoords: {lat: 11.0168, lng: 76.9558},
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SERVICES: TravelService[] = [
  {
    id: 'cab-booking',
    number: '01',
    title: 'Cab Booking',
    subtitle: 'Point-to-Point & Hourly',
    description:
      'Prompt, well-maintained cabs for daily errands, business meetings, and station pickups across Coimbatore with courteous drivers.',
    highlights: ['Clean air-conditioned vehicles', 'Flexible pickup points', 'Transparent trip coordination'],
    featured: true,
  },
  {
    id: 'local-sightseeing',
    number: '02',
    title: 'Local Sightseeing',
    subtitle: 'Coimbatore & Nearby',
    description:
      'Planned full-day and half-day city circuits covering Marudhamalai, Isha Yoga Center, Perur Pateeswarar Temple, and scenic parks.',
    highlights: ['Paced local itineraries', 'Experienced city drivers', 'Customizable stopovers'],
  },
  {
    id: 'outstation-trips',
    number: '03',
    title: 'Outstation Trips',
    subtitle: 'Tamil Nadu & Neighbouring States',
    description:
      'One-way drops and multi-day round trips from Coimbatore to hill stations, coastal towns, and temple circuits across South India.',
    highlights: ['Hill & highway expertise', 'One-way or round-trip options', 'Multi-day driver support'],
    featured: true,
  },
  {
    id: 'airport-transfers',
    number: '04',
    title: 'Airport Transfers',
    subtitle: 'Coimbatore International Airport',
    description:
      'Punctual airport pickups and drop-offs aligned to your flight schedule, serving Coimbatore Airport and connecting regional hubs.',
    highlights: ['Early morning & late-night availability', 'Flight-aligned pickup timing', 'Ample luggage space'],
  },
  {
    id: 'family-trips',
    number: '05',
    title: 'Family Trips',
    subtitle: 'Comfortable Leisure Travel',
    description:
      'Relaxed family vacations designed for comfort across generations, with spacious seating and unhurried travel schedules.',
    highlights: ['Spacious SUV & sedan choices', 'Senior- and child-friendly pacing', 'Doorstep pickup & drop'],
  },
  {
    id: 'group-travel',
    number: '06',
    title: 'Group Travel',
    subtitle: 'Corporate, College & Events',
    description:
      'Coordinated transport for weddings, pilgrim groups, team retreats, and student excursions with dedicated multi-seater options.',
    highlights: ['Coordinated group logistics', 'Multi-vehicle & tempo options', 'Dedicated trip point of contact'],
  },
  {
    id: 'customized-packages',
    number: '07',
    title: 'Customized Tour Packages',
    subtitle: 'Tailored Itineraries',
    description:
      'Build your own South India route—combine hill stations, heritage temples, and coastal stays around your dates and preferences.',
    highlights: ['Route planned around your dates', 'Suggested stays & stopovers', 'End-to-end travel assistance'],
    featured: true,
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'ooty-coonoor',
    name: 'Ooty & Coonoor',
    region: 'Nilgiri Hills, Tamil Nadu',
    category: 'Hill Stations',
    distanceFromCoimbatore: '~85 km from Coimbatore',
    description:
      'Cool mountain air, emerald tea gardens, Botanical Gardens, and scenic viewpoints reached via the classic Mettupalayam ghat climb.',
    image: '/src/assets/images/dest_ooty_hills_1797092919848.jpg',
    imageAlt: 'Terraced green tea plantations and misty ridges in Ooty and Coonoor',
    coordinates: {lat: 11.4102, lng: 76.695},
  },
  {
    id: 'kodaikanal',
    name: 'Kodaikanal',
    region: 'Dindigul District, Tamil Nadu',
    category: 'Hill Stations',
    distanceFromCoimbatore: '~175 km from Coimbatore',
    description:
      'Misty pine forests, tranquil Kodaikanal Lake, Coaker’s Walk, and Pillar Rocks—ideal for serene weekend and family retreats.',
    image: '/src/assets/images/dest_kodaikanal_lake_1797092922946.jpg',
    imageAlt: 'Calm misty mountain lake surrounded by pine forests in Kodaikanal',
    coordinates: {lat: 10.2381, lng: 77.4892},
  },
  {
    id: 'munnar',
    name: 'Munnar',
    region: 'Idukki, Kerala',
    category: 'Hill Stations',
    distanceFromCoimbatore: '~160 km from Coimbatore',
    description:
      'Rolling high-altitude tea estates, Eravikulam’s misty valleys, and cascading waterfalls just across the Western Ghats from Pollachi.',
    image: '/src/assets/images/dest_munnar_valleys_1797092918443.jpg',
    imageAlt: 'Rolling green hills and winding mountain road in Munnar',
    coordinates: {lat: 10.0889, lng: 77.0595},
  },
  {
    id: 'madurai',
    name: 'Madurai',
    region: 'Southern Tamil Nadu',
    category: 'Heritage & Temples',
    distanceFromCoimbatore: '~210 km from Coimbatore',
    description:
      'A timeless cultural centre anchored by the Meenakshi Amman Temple, Thirumalai Nayakkar Mahal, and vibrant heritage streets.',
    image: '/src/assets/images/dest_madurai_heritage_1797092918853.jpg',
    imageAlt: 'Carved South Indian temple gopuram tower in Madurai under golden afternoon light',
    coordinates: {lat: 9.9252, lng: 78.1198},
  },
  {
    id: 'valparai',
    name: 'Valparai & Athirappilly',
    region: 'Anamalai Hills, Tamil Nadu',
    category: 'Scenic Escapes',
    distanceFromCoimbatore: '~105 km from Coimbatore',
    description:
      'Forty hairpin bends winding past Aliyar Dam, rainforest reserves, and quiet tea estates along the Pollachi–Valparai corridor.',
    coordinates: {lat: 10.3269, lng: 76.9512},
  },
  {
    id: 'rameswaram-kanyakumari',
    name: 'Rameswaram & Kanyakumari',
    region: 'Coastal Tamil Nadu',
    category: 'Heritage & Temples',
    distanceFromCoimbatore: '~390 km from Coimbatore',
    description:
      'Sacred island shores, Pamban Bridge views, and the southern ocean confluence at Kanyakumari arranged as multi-day circuit tours.',
    coordinates: {lat: 9.2876, lng: 79.3129},
  },
  {
    id: 'mysuru-coorg',
    name: 'Mysuru & Coorg',
    region: 'Southern Karnataka',
    category: 'Scenic Escapes',
    distanceFromCoimbatore: '~210 km from Coimbatore',
    description:
      'Palace heritage in Mysuru paired with mist-wrapped coffee plantations and forest trails in Kodagu via the Sathyamangalam route.',
    coordinates: {lat: 12.2958, lng: 76.6394},
  },
];

export const ABOUT_PILLARS = [
  {
    title: 'Customer Satisfaction',
    description:
      'Clear communication from your first enquiry to final drop-off, with itineraries shaped around your schedule and comfort.',
  },
  {
    title: 'Reliable Service',
    description:
      'Punctual pickups for early airport departures, temple timings, and outstation plans so your trip stays on track.',
  },
  {
    title: 'Comfortable Journeys',
    description:
      'Clean, well-kept vehicles suited for smooth city transfers, long highways, and winding Western Ghats hill roads.',
  },
  {
    title: 'Professional Travel Assistance',
    description:
      'Helpful local guidance on routes, travel durations, and sightseeing sequences across Coimbatore, Tamil Nadu, and South India.',
  },
];
