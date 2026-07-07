import { MONTH_OPTIONS } from "../../utils/transactions";

function MonthYearFilter({ month, year, onMonthChange, onYearChange, years = [] }) {
  return (
    <div className="flex flex-wrap items-end gap-2 rounded-xl border border-[#d7e5f2] bg-white p-2 shadow-sm">
      <label className="flex min-w-[130px] flex-col gap-1 text-[11px] font-semibold uppercase tracking-wide text-[#5d738b]">
        Mois
        <select
          value={month}
          onChange={(event) => onMonthChange(event.target.value)}
          className="rounded-lg border border-[#d2e1ef] bg-white px-2.5 py-1.5 text-sm font-semibold text-[#102741] outline-none transition focus:border-[#2f88bf] focus:ring-2 focus:ring-[#2f88bf]/20"
        >
          {MONTH_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label className="flex min-w-[100px] flex-col gap-1 text-[11px] font-semibold uppercase tracking-wide text-[#5d738b]">
        Annee
        <select
          value={year}
          onChange={(event) => onYearChange(event.target.value)}
          className="rounded-lg border border-[#d2e1ef] bg-white px-2.5 py-1.5 text-sm font-semibold text-[#102741] outline-none transition focus:border-[#2f88bf] focus:ring-2 focus:ring-[#2f88bf]/20"
        >
          {years.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

export default MonthYearFilter;

