import { Footprints, TramFront, TrainFront, Car, CarTaxiFront, Bus, Sparkles, Wallet, Zap } from 'lucide-react';

// Full class strings so Tailwind can detect them.
export const MODES = {
  Walk:  { icon: Footprints,   hex: '#64748b', chip: 'bg-slate-100 text-slate-600 dark:bg-slate-700/70 dark:text-slate-300' },
  Auto:  { icon: Car,          hex: '#f59e0b', chip: 'bg-amber-100 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300' },
  Cab:   { icon: CarTaxiFront, hex: '#eab308', chip: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-400/15 dark:text-yellow-300' },
  Train: { icon: TrainFront,   hex: '#4f46e5', chip: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-300' },
  Metro: { icon: TramFront,    hex: '#2563eb', chip: 'bg-blue-100 text-blue-600 dark:bg-blue-400/15 dark:text-blue-300' },
  Bus:   { icon: Bus,          hex: '#7c3aed', chip: 'bg-violet-100 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300' },
};

export const FILTERS = {
  'Best Overall': { icon: Sparkles, tag: 'Recommended for you' },
  Cheapest: { icon: Wallet, tag: 'Lowest fare' },
  Fastest: { icon: Zap, tag: 'Saves time' },
  'Least Walking': { icon: Footprints, tag: 'Minimal walking' },
};

// Autocomplete list (all of these match the demo backend).
export const PLACES = [
  'Durg Indira Market', 'Durg Railway Station', 'Raipur Shankar Nagar', 'Raipur Junction',
  'Punjabi Bagh Delhi', 'Noida Sector 75',
];

// Approximate demo coordinates, keyed by the "origin" the API returns.
// pts = [start, hub 1, hub 2, end]; leg i is drawn from pts[i] to pts[i + 1].
export const GEO = {
  'Durg Indira Market': {
    names: ['Durg Indira Market', 'Durg Junction', 'Raipur Junction', 'Raipur Shankar Nagar'],
    pts: [[21.1904, 81.2849], [21.1858, 81.287], [21.2497, 81.629], [21.2412, 81.6558]],
  },
  'Punjabi Bagh Delhi': {
    names: ['Punjabi Bagh', 'Punjabi Bagh Metro', 'Noida Sector 76 Metro', 'Noida Sector 75'],
    pts: [[28.6683, 77.1311], [28.6735, 77.1318], [28.5686, 77.3828], [28.57, 77.392]],
  },
};

const VERB = { Walk: 'Walk', Auto: 'Take an auto', Cab: 'Book a cab', Train: 'Board the train', Metro: 'Board the metro', Bus: 'Catch a bus' };

export const buildSteps = (option, geo) =>
  option.legs.map((l, i) => ({
    ...l,
    text: `${VERB[l.mode] || l.mode} from ${geo?.names[i] ?? 'start'} to ${geo?.names[i + 1] ?? 'end'}`,
  }));
