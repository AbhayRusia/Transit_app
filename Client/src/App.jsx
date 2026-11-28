import { useEffect, useState } from 'react';
import { AlertCircle, ArrowRight, Moon, Navigation, Sun } from 'lucide-react';
import SearchCard from './components/SearchCard';
import FilterPills from './components/FilterPills';
import JourneyCard from './components/JourneyCard';
import MapCanvas from './components/MapCanvas';
import { useBottomSheet } from './hooks/useBottomSheet';
import { GEO } from './lib/data';

const API = 'http://localhost:5050/api/routes';
const DEMOS = [['Durg Indira Market', 'Raipur Shankar Nagar'], ['Punjabi Bagh Delhi', 'Noida Sector 75']];
const GLASS = 'border border-white/70 bg-white/75 shadow-2xl shadow-slate-900/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/75';

export default function App() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [results, setResults] = useState(null);
  const [active, setActive] = useState('Best Overall');
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [dark, setDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  const sheet = useBottomSheet();

  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);

  const search = async (o = from, d = to) => {
    setError('');
    if (!o.trim() || !d.trim()) return setError('Enter both a start point and a destination.');
    setLoading(true);
    try {
      const res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ origin: o, destination: d }) });
      const data = await res.json();
      if (!res.ok) { setResults(null); setError(data.error); }
      else { setResults(data); setActive('Best Overall'); setOpen(false); sheet.setH(Math.round(window.innerHeight * 0.62)); }
    } catch {
      setError('Cannot reach the server. Start the backend on port 5050.');
    }
    setLoading(false);
  };

  // Demo stub: asks for permission, then fills a demo location.
  // Replace with reverse geocoding of the returned coordinates.
  const useGPS = () =>
    navigator.geolocation?.getCurrentPosition(() => setFrom('Current location, Durg'), () => setError('Location permission was denied.'));

  const geo = results ? GEO[results.origin] : null;
  const selected = results?.options.find((o) => o.label === active);

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-100 font-sans text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <div className="absolute inset-0 isolate"><MapCanvas geo={geo} option={selected} dark={dark} /></div>

      {/* Desktop: left panel. To centre it instead, swap lg:left-4 for lg:left-1/2 lg:-translate-x-1/2 */}
      <aside style={{ '--sheet-h': `${sheet.h}px` }}
        className={`${GLASS} fixed inset-x-0 bottom-0 z-20 flex h-[var(--sheet-h)] flex-col rounded-t-3xl lg:absolute lg:inset-x-auto lg:bottom-4 lg:left-4 lg:top-4 lg:h-auto lg:w-[560px] lg:rounded-3xl ${sheet.dragging ? '' : 'transition-[height] duration-300'}`}>
        <div {...sheet.bind} className="h-6 w-full shrink-0 cursor-grab touch-none pt-2 lg:hidden" aria-label="Drag to resize">
          <div className="mx-auto h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-600" />
        </div>

        <header className="flex shrink-0 items-center justify-between px-5 pb-3 pt-1 lg:pt-5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/30"><Navigation size={18} /></span>
            <div>
              <h1 className="text-lg font-extrabold leading-none tracking-tight">TripSmart</h1>
              <p className="mt-1 text-xs text-slate-400">One trip. Every option. Best journey.</p>
            </div>
          </div>
          <button type="button" onClick={() => setDark((d) => !d)} aria-label="Toggle dark mode"
            className="grid h-9 w-9 place-items-center rounded-full bg-white/70 ring-1 ring-slate-200 transition hover:scale-105 dark:bg-slate-800 dark:ring-slate-700">
            {dark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </header>

        {/* 1. Search card, pinned at the top */}
        <div className="shrink-0 px-4">
          <SearchCard from={from} to={to} setFrom={setFrom} setTo={setTo} onGPS={useGPS} onSearch={() => search()} loading={loading} />
          {error && (
            <div role="alert" className="mt-3 flex items-start gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">
              <AlertCircle size={16} className="mt-0.5 shrink-0" /> {error}
            </div>
          )}
        </div>

        {/* 2. Filter pills, directly below the search card */}
        {results && <div className="shrink-0 px-4 pt-2"><FilterPills options={results.options} active={active} onChange={(l) => { setActive(l); setOpen(false); }} /></div>}

        {/* 3. Active route card, only this area scrolls */}
        <div className="flex-1 space-y-3 overflow-y-auto px-4 pb-6 pt-2">
          {selected ? (
            <>
              <p className="px-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{results.origin} → {results.destination}</p>
              <JourneyCard option={selected} geo={geo} open={open} onToggle={() => setOpen((o) => !o)} />
            </>
          ) : (
            <div className="space-y-2 pt-2">
              <p className="px-1 text-sm font-semibold text-slate-500 dark:text-slate-400">Try a demo route</p>
              {DEMOS.map(([a, b]) => (
                <button key={a} type="button" onClick={() => { setFrom(a); setTo(b); search(a, b); }}
                  className="flex w-full items-center justify-between gap-2 rounded-2xl bg-white/60 px-4 py-3 text-left text-sm font-medium shadow-sm transition hover:shadow-md dark:bg-slate-800/60">
                  <span>{a}</span><ArrowRight size={14} className="shrink-0 text-slate-400" /><span>{b}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
