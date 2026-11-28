import { Fragment } from 'react';
import { ChevronDown, Clock, Repeat, Wallet } from 'lucide-react';
import { FILTERS, MODES, buildSteps } from '../lib/data';

const Stat = ({ icon: Icon, label, value, sub }) => (
  <div className="rounded-2xl bg-slate-50 px-3 py-2.5 dark:bg-slate-900/60">
    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400"><Icon size={12} /> {label}</div>
    <div className="mt-0.5 text-base font-bold tabular-nums">{value}</div>
    {sub && <div className="mt-0.5 text-[10px] font-medium text-slate-400">{sub}</div>}
  </div>
);

// Shows the route for the selected filter tab, so it is always the active (green-bordered) card.
export default function JourneyCard({ option, geo, open, onToggle }) {
  const F = FILTERS[option.label];
  const steps = buildSteps(option, geo);
  const sequence = option.legs.map((l) => l.mode).join(' → ');
  const breakdown = option.legs.map((l) => `₹${l.fare}`).join(' + ');

  return (
    <article className="rounded-2xl border-2 border-emerald-500 bg-white p-4 shadow-lg dark:bg-slate-800">
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="flex items-center gap-1.5 text-sm font-bold"><F.icon size={16} className="text-emerald-600" /> {option.label}</span>
          <p className="mt-0.5 text-xs font-medium text-slate-400">{sequence}</p>
        </div>
        <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">{F.tag}</span>
      </div>

      <div className="mt-4 flex items-start">
        {option.legs.map((l, i) => {
          const M = MODES[l.mode] || MODES.Walk;
          const Icon = M.icon;
          return (
            <Fragment key={i}>
              <div className="flex w-20 shrink-0 flex-col items-center gap-1.5 text-center">
                <span className={`grid h-11 w-11 place-items-center rounded-2xl ${M.chip}`}><Icon size={20} /></span>
                <span className="text-xs font-bold">{l.mode}</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500 dark:bg-slate-700 dark:text-slate-300">{l.time} • ₹{l.fare}</span>
              </div>
              {i < option.legs.length - 1 && <div className="mt-5 min-w-3 flex-1 border-t-2 border-dashed border-slate-300 dark:border-slate-600" />}
            </Fragment>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <Stat icon={Wallet} label="Fare" value={`₹${option.totalFare}`} sub={breakdown} />
        <Stat icon={Clock} label="Total time" value={option.totalTime} />
        <Stat icon={Repeat} label="Transfers" value={option.transfers} />
      </div>

      <button type="button" onClick={onToggle}
        className="mt-3 flex w-full items-center justify-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
        {open ? 'Hide steps' : 'Show step-by-step'}
        <ChevronDown size={14} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>

      <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <ol className="pt-4">
            {steps.map((s, i) => {
              const M = MODES[s.mode] || MODES.Walk;
              const Icon = M.icon;
              return (
                <li key={i} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span className={`grid h-8 w-8 place-items-center rounded-xl ${M.chip}`}><Icon size={15} /></span>
                    {i < steps.length - 1 && <span className="my-1 w-px flex-1 bg-slate-200 dark:bg-slate-700" />}
                  </div>
                  <div className="pb-4 text-sm">
                    <p className="font-semibold">{s.text}</p>
                    <p className="text-xs text-slate-400">{s.time} • ₹{s.fare}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </article>
  );
}
