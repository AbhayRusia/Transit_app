import { useState } from 'react';
import { ArrowUpDown, Loader2, LocateFixed, MapPin, Navigation, X } from 'lucide-react';
import { PLACES } from '../lib/data';

function Field({ id, label, value, onChange, placeholder, focused, setFocused, extra }) {
  const q = value.trim().toLowerCase();
  const hits = focused === id ? PLACES.filter((p) => p.toLowerCase().includes(q) && p.toLowerCase() !== q).slice(0, 5) : [];
  return (
    <div className="relative min-w-0">
      <span className="text-xs font-medium text-slate-400">{label}</span>
      <div className="flex items-center gap-2">
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(id)}
          onBlur={() => setFocused(null)}
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent py-1 text-[15px] font-semibold outline-none placeholder:font-medium placeholder:text-slate-400"
        />
        {value && (
          <button type="button" aria-label={`Clear ${label}`} onMouseDown={(e) => e.preventDefault()} onClick={() => onChange('')}
            className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-slate-200 text-slate-500 transition hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-300">
            <X size={12} />
          </button>
        )}
        {extra}
      </div>
      {hits.length > 0 && (
        <ul className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-800">
          {hits.map((p) => (
            <li key={p}>
              <button type="button" onMouseDown={(e) => { e.preventDefault(); onChange(p); setFocused(null); }}
                className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm transition hover:bg-emerald-50 dark:hover:bg-slate-700">
                <MapPin size={14} className="text-slate-400" /> {p}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function SearchCard({ from, to, setFrom, setTo, onGPS, onSearch, loading }) {
  const [focused, setFocused] = useState(null);
  const [turns, setTurns] = useState(0);
  const swap = () => { setFrom(to); setTo(from); setTurns((t) => t + 1); };

  const gps = (
    <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={onGPS}
      className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100 dark:bg-emerald-500/15 dark:text-emerald-300">
      <LocateFixed size={12} /> Current
    </button>
  );

  return (
    <div onKeyDown={(e) => e.key === 'Enter' && onSearch()}
      className="rounded-3xl bg-white/80 p-3 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-800/70 dark:ring-slate-700">
      <div className="flex gap-3">
        <div className="flex flex-col items-center py-4">
          <span className="h-3 w-3 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" />
          <span className="my-1 flex-1 border-l-2 border-dashed border-slate-300 dark:border-slate-600" />
          <MapPin size={16} className="text-red-500" />
        </div>
        <div className="min-w-0 flex-1">
          <Field id="from" label="From" value={from} onChange={setFrom} placeholder="Where are you now?" focused={focused} setFocused={setFocused} extra={gps} />
          <div className="my-2 h-px bg-slate-200 dark:bg-slate-700" />
          <Field id="to" label="To" value={to} onChange={setTo} placeholder="Where to?" focused={focused} setFocused={setFocused} />
        </div>
        <button type="button" onClick={swap} aria-label="Swap start and destination"
          className="grid h-9 w-9 shrink-0 self-center place-items-center rounded-full bg-white shadow-md ring-1 ring-slate-200 transition hover:scale-110 dark:bg-slate-700 dark:ring-slate-600">
          <ArrowUpDown size={16} className="transition-transform duration-300" style={{ transform: `rotate(${turns * 180}deg)` }} />
        </button>
      </div>
      <button type="button" onClick={onSearch} disabled={loading}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/25 transition-all duration-300 hover:shadow-xl active:scale-[0.99] disabled:opacity-60">
        {loading ? <Loader2 size={16} className="animate-spin" /> : <Navigation size={16} />}
        {loading ? 'Finding routes...' : 'Find best journey'}
      </button>
    </div>
  );
}
