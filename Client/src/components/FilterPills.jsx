import { FILTERS } from '../lib/data';

export default function FilterPills({ options, active, onChange }) {
  return (
    <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-2">
      {options.map((o) => {
        const Icon = FILTERS[o.label].icon;
        const on = active === o.label;
        const meta = o.label === 'Cheapest' ? `₹${o.totalFare}` : o.totalTime;
        return (
          <button key={o.label} type="button" onClick={() => onChange(o.label)} aria-pressed={on}
            className={`flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-300 ${
              on
                ? 'scale-[1.03] bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                : 'bg-white/70 text-slate-600 ring-1 ring-slate-200 hover:bg-white dark:bg-slate-800/70 dark:text-slate-300 dark:ring-slate-700'
            }`}>
            <Icon size={14} /> {o.label} • {meta}
          </button>
        );
      })}
    </div>
  );
}
