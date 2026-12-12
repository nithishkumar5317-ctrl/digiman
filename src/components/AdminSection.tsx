import {useState} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Lock,
  LockOpen,
  Plus,
  ShieldCheck,
  Trash2,
  XCircle,
} from 'lucide-react';
import {VehicleCapacityOption} from '../data/travelData';

const STORAGE_PIN_HASH_KEY = 'digiman_admin_pin_hash_v1';
const SESSION_ADMIN_KEY = 'digiman_admin_unlocked_v1';

interface AdminSectionProps {
  capacities: VehicleCapacityOption[];
  onToggleAvailability: (id: string) => void;
  onAddCapacity: (item: VehicleCapacityOption) => void;
  onRemoveCapacity: (id: string) => void;
}

async function hashPin(pin: string): Promise<string> {
  const normalized = pin.trim();
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(`digiman:${normalized}`);
    const digest = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  let acc = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    acc = (acc * 31 + normalized.charCodeAt(i)) >>> 0;
  }
  return `fallback-${acc.toString(16)}`;
}

export function AdminSection({
  capacities,
  onToggleAvailability,
  onAddCapacity,
  onRemoveCapacity,
}: AdminSectionProps) {
  const [storedPinHash, setStoredPinHash] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_PIN_HASH_KEY);
    } catch {
      return null;
    }
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_ADMIN_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [showLoginForm, setShowLoginForm] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [newCapacityLabel, setNewCapacityLabel] = useState('');
  const [newVehicleClass, setNewVehicleClass] = useState('');
  const [newIdealFor, setNewIdealFor] = useState('');
  const [addError, setAddError] = useState('');

  const handleSetupPin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (pinInput.trim().length < 4) {
      setAuthError('Please choose an Admin PIN with at least 4 characters.');
      return;
    }
    if (pinInput.trim() !== confirmPinInput.trim()) {
      setAuthError('The two PIN entries do not match.');
      return;
    }
    const digest = await hashPin(pinInput);
    try {
      localStorage.setItem(STORAGE_PIN_HASH_KEY, digest);
      sessionStorage.setItem(SESSION_ADMIN_KEY, 'true');
    } catch {
      // Continue in memory if storage is blocked
    }
    setStoredPinHash(digest);
    setIsAdmin(true);
    setShowLoginForm(false);
    setPinInput('');
    setConfirmPinInput('');
  };

  const handleUnlockAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (!storedPinHash) {
      return;
    }
    const digest = await hashPin(pinInput);
    if (digest !== storedPinHash) {
      setAuthError('Incorrect Admin PIN. Only the agency admin can manage availability.');
      return;
    }
    try {
      sessionStorage.setItem(SESSION_ADMIN_KEY, 'true');
    } catch {
      // Continue in memory
    }
    setIsAdmin(true);
    setShowLoginForm(false);
    setPinInput('');
  };

  const handleLockAdmin = () => {
    try {
      sessionStorage.removeItem(SESSION_ADMIN_KEY);
    } catch {
      // Ignore
    }
    setIsAdmin(false);
    setShowLoginForm(false);
    setPinInput('');
    setConfirmPinInput('');
    setAuthError('');
  };

  const handleAddCustomCapacity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) {
      return;
    }
    setAddError('');
    const label = newCapacityLabel.trim();
    const vClass = newVehicleClass.trim() || 'Custom Group Vehicle';
    const desc =
      newIdealFor.trim() ||
      'Custom group or outstation capacity arranged on request.';

    if (label.length < 2) {
      setAddError('Enter a vehicle capacity label (e.g., 20 Seater Coach).');
      return;
    }

    onAddCapacity({
      id: `custom-${Date.now()}`,
      capacityLabel: label,
      vehicleClass: vClass,
      passengerRange: label,
      idealFor: desc,
      available: true,
      isCustom: true,
    });

    setNewCapacityLabel('');
    setNewVehicleClass('');
    setNewIdealFor('');
  };

  return (
    <section
      id="admin"
      className="border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-slate-500">
                Agency Management
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900">
                Admin Login &amp; Vehicle Availability Controls
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Restricted to Digiman Travels Agency administrators to update
                available and unavailable seating capacities.
              </p>
            </div>

            <div className="shrink-0">
              {isAdmin ? (
                <button
                  type="button"
                  onClick={handleLockAdmin}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-emerald-800 bg-emerald-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 focus-visible:ring-offset-2"
                >
                  <LockOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Lock Admin Controls</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setAuthError('');
                    setShowLoginForm((prev) => !prev);
                  }}
                  aria-expanded={showLoginForm}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-100 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
                >
                  <Lock className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
                  <span>Admin Login</span>
                </button>
              )}
            </div>
          </div>

          {/* Admin Login / PIN Setup Form */}
          {!isAdmin && showLoginForm && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="max-w-md">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                    <ShieldCheck className="h-4 w-4 text-emerald-900" aria-hidden="true" />
                    <span>
                      {storedPinHash
                        ? 'Admin Verification Required'
                        : 'Set Up Admin Passcode'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {storedPinHash
                      ? 'Enter your Admin PIN to unlock the vehicle availability toggle buttons.'
                      : 'Create a private Admin PIN for this browser so only the agency admin can toggle vehicle capacities.'}
                  </p>
                </div>

                <form
                  onSubmit={storedPinHash ? handleUnlockAdmin : handleSetupPin}
                  className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-end lg:max-w-xl"
                >
                  <div className="flex-1">
                    <label
                      htmlFor="admin-pin-input"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      {storedPinHash ? 'Admin PIN' : 'Create Admin PIN (4+ chars)'}
                    </label>
                    <input
                      id="admin-pin-input"
                      type="password"
                      autoComplete="current-password"
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      placeholder="Enter PIN"
                      className="mt-1 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                    />
                  </div>

                  {!storedPinHash && (
                    <div className="flex-1">
                      <label
                        htmlFor="admin-pin-confirm"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Confirm PIN
                      </label>
                      <input
                        id="admin-pin-confirm"
                        type="password"
                        autoComplete="new-password"
                        value={confirmPinInput}
                        onChange={(e) => setConfirmPinInput(e.target.value)}
                        placeholder="Confirm PIN"
                        className="mt-1 w-full min-h-[42px] rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20"
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800"
                    >
                      {storedPinHash ? 'Unlock Controls' : 'Save PIN & Unlock'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowLoginForm(false);
                        setAuthError('');
                      }}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>

              {authError && (
                <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-red-700">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{authError}</span>
                </p>
              )}
            </div>
          )}

          {/* Unlocked Admin Availability Controls */}
          {isAdmin && (
            <div className="mt-6 space-y-6">
              <div className="flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-sm text-emerald-950">
                <ShieldCheck
                  className="h-5 w-5 shrink-0 text-emerald-800"
                  aria-hidden="true"
                />
                <span>
                  <strong>Admin Mode Active:</strong> Changes below update live
                  availability in the Fleet section and Book Your Trip form.
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {capacities.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div>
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

                        {item.isCustom && (
                          <button
                            type="button"
                            onClick={() => onRemoveCapacity(item.id)}
                            aria-label={`Remove ${item.capacityLabel}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-red-50 hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>

                      <p className="mt-2 font-display text-lg font-semibold text-slate-900 tabular-nums">
                        {item.capacityLabel}
                      </p>
                      <p className="text-xs text-slate-500">{item.vehicleClass}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleAvailability(item.id)}
                      aria-pressed={item.available}
                      className={`mt-4 inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-800 ${
                        item.available
                          ? 'border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100'
                          : 'border-emerald-800 bg-emerald-900 text-white hover:bg-emerald-800'
                      }`}
                    >
                      {item.available ? (
                        <>
                          <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Mark Not Available</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Mark Available</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Custom Capacity */}
              <form
                onSubmit={handleAddCustomCapacity}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h3 className="text-sm font-semibold text-slate-900">
                  Add Another Vehicle Capacity Tier
                </h3>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:items-end">
                  <div>
                    <label
                      htmlFor="admin-new-capacity"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Seating Capacity *
                    </label>
                    <input
                      id="admin-new-capacity"
                      type="text"
                      value={newCapacityLabel}
                      onChange={(e) => setNewCapacityLabel(e.target.value)}
                      placeholder="e.g., 20 Seater Coach"
                      className="mt-1 w-full min-h-[40px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-new-type"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Vehicle Type
                    </label>
                    <input
                      id="admin-new-type"
                      type="text"
                      value={newVehicleClass}
                      onChange={(e) => setNewVehicleClass(e.target.value)}
                      placeholder="e.g., Mini Bus / AC Coach"
                      className="mt-1 w-full min-h-[40px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admin-new-note"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Trip Note
                    </label>
                    <input
                      id="admin-new-note"
                      type="text"
                      value={newIdealFor}
                      onChange={(e) => setNewIdealFor(e.target.value)}
                      placeholder="e.g., Weddings & corporate tours"
                      className="mt-1 w-full min-h-[40px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-800 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-900 whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add Capacity</span>
                  </button>
                </div>
                {addError && (
                  <p className="mt-2.5 text-xs font-medium text-red-700">{addError}</p>
                )}
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
