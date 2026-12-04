import { addDay, toISODate } from "../utils/dates";

interface DateStripProps {
  selected: string | null;
  onSelect: (date: string | null) => void;
  marked: Set<string>; // dates that have at least one task
}

const part = (date: Date, options: Intl.DateTimeFormatOptions) => date.toLocaleDateString("en", options);

export default function DateStrip({ selected, onSelect, marked }: DateStripProps) {
  const days = Array.from({ length: 14 }, (_, i) => addDay(new Date(), i));

  return (
    <div role="group" aria-label="Filter by due date" className="-mx-6 flex gap-3 overflow-x-auto px-6 pb-3">
      {days.map((day) => {
        const iso = toISODate(day);
        const active = iso === selected;
        return (
          <button
            key={iso}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(active ? null : iso)}
            className={`relative flex w-16 shrink-0 flex-col items-center rounded-2xl py-3 text-xs uppercase transition ${
              active ? "bg-brand text-white shadow-lg shadow-brand/30" : "bg-white text-ink/60"
            }`}
          >
            <span>{part(day, { month: "short" })}</span>
            <span className="text-xl font-semibold">{day.getDate()}</span>
            <span>{part(day, { weekday: "short" })}</span>
            {marked.has(iso) && (
              <span className={`absolute right-2 top-2 size-1.5 rounded-full ${active ? "bg-white" : "bg-brand"}`} />
            )}
          </button>
        );
      })}
    </div>
  );
}
