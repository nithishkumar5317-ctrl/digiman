import {useEffect, useState} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin} from 'lucide-react';
import {BUSINESS_INFO, DESTINATIONS} from '../data/travelData';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as
  | string
  | undefined;

interface MapPinItem {
  id: string;
  label: string;
  subtitle: string;
  position: {lat: number; lng: number};
  isHub?: boolean;
}

const MAP_LOCATIONS: MapPinItem[] = [
  {
    id: 'coimbatore',
    label: BUSINESS_INFO.name,
    subtitle: `${BUSINESS_INFO.location} · ${BUSINESS_INFO.phoneDisplay}`,
    position: BUSINESS_INFO.coimbatoreCoords,
    isHub: true,
  },
  ...DESTINATIONS.slice(0, 4).map((d) => ({
    id: d.id,
    label: d.name,
    subtitle: `${d.region} · ${d.distanceFromCoimbatore}`,
    position: d.coordinates,
  })),
];

function MapCameraSync({
  target,
  zoom,
}: {
  target: {lat: number; lng: number};
  zoom: number;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map) {
      return;
    }
    map.panTo(target);
    map.setZoom(zoom);
  }, [map, target.lat, target.lng, zoom]);

  return null;
}

function LocationMarker({
  item,
  isSelected,
  onSelect,
  onClose,
}: {
  item: MapPinItem;
  isSelected: boolean;
  onSelect: () => void;
  onClose: () => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={item.position}
        title={item.label}
        onClick={onSelect}
      >
        <Pin
          background={item.isHub ? '#064e3b' : '#0f172a'}
          borderColor="#ffffff"
          glyphColor="#ffffff"
          scale={item.isHub ? 1.2 : 1.0}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={onClose}>
          <div className="p-1 text-slate-900">
            <p className="text-sm font-semibold">{item.label}</p>
            <p className="mt-1 text-xs text-slate-600">{item.subtitle}</p>
            {item.isHub && (
              <a
                href={BUSINESS_INFO.phoneHref}
                className="mt-2 inline-block text-xs font-semibold text-emerald-900 underline"
              >
                Call {BUSINESS_INFO.phoneDisplay}
              </a>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function CoimbatoreMap() {
  const [selectedId, setSelectedId] = useState<string>('coimbatore');

  const activeLocation =
    MAP_LOCATIONS.find((loc) => loc.id === selectedId) ?? MAP_LOCATIONS[0];
  const zoomLevel = activeLocation.isHub ? 12 : 10;

  const googleMapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${BUSINESS_INFO.location}`
  )}`;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">
            Location &amp; Regional Route Map
          </h3>
          <p className="mt-0.5 text-xs text-slate-600">
            Centered in {BUSINESS_INFO.location}. Select a pin to preview key
            outstation routes.
          </p>
        </div>

        <a
          href={googleMapsExternalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:text-emerald-900 whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Location Selector Strip */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-200 bg-white px-4 py-2.5">
        {MAP_LOCATIONS.map((loc) => {
          const active = loc.id === selectedId;
          return (
            <button
              key={loc.id}
              type="button"
              onClick={() => setSelectedId(loc.id)}
              aria-pressed={active}
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 ${
                active
                  ? 'bg-emerald-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
              }`}
            >
              {loc.isHub ? 'Coimbatore (Base)' : loc.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Map Container with Explicit Height (CF2) */}
      <div className="h-[360px] w-full sm:h-[400px] bg-slate-100">
        {GOOGLE_MAPS_API_KEY ? (
          <APIProvider
            apiKey={GOOGLE_MAPS_API_KEY}
            libraries={['marker']}
            language="en"
            region="IN"
          >
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={BUSINESS_INFO.coimbatoreCoords}
              defaultZoom={12}
              gestureHandling="cooperative"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              className="h-full w-full"
            >
              <MapCameraSync target={activeLocation.position} zoom={zoomLevel} />
              {MAP_LOCATIONS.map((loc) => (
                <LocationMarker
                  key={loc.id}
                  item={loc}
                  isSelected={selectedId === loc.id}
                  onSelect={() => setSelectedId(loc.id)}
                  onClose={() => setSelectedId('')}
                />
              ))}
            </GoogleMap>
          </APIProvider>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <MapPin className="h-8 w-8 text-emerald-900" aria-hidden="true" />
            <p className="mt-3 text-base font-semibold text-slate-900">
              {BUSINESS_INFO.name}
            </p>
            <p className="mt-1 text-sm text-slate-600">{BUSINESS_INFO.location}</p>
            <a
              href={googleMapsExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              <span>View Coimbatore on Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
