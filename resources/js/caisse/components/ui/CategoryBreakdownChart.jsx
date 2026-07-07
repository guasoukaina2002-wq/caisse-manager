import { formatCurrency } from "../../utils/transactions";

function CategoryBreakdownChart({ rows = [], title = "Top categories" }) {
  if (!rows.length) {
    return (
      <article className="rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm">
        <h3 className="mb-3 text-lg font-bold text-[#102741]">{title}</h3>
        <p className="rounded-xl border border-dashed border-[#d7e5f2] bg-[#f8fbfe] p-5 text-sm text-[#5d738b]">
          Pas assez de donnees pour afficher cette vue.
        </p>
      </article>
    );
  }

  const max = Math.max(1, ...rows.map((row) => Number(row.value ?? 0)));

  return (
    <article className="rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-lg font-bold text-[#102741]">{title}</h3>
      <div className="space-y-4">
        {rows.map((row) => (
          <div key={row.label} className="space-y-1.5">
            <div className="flex items-center justify-between gap-3 text-sm">
              <p className="font-semibold text-[#1e4d7b]">{row.label}</p>
              <p className="font-semibold text-[#4b667f]">{formatCurrency(row.value)}</p>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-[#edf4fb]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2f88bf] to-[#1e4d7b]"
                style={{ width: `${Math.max((Number(row.value ?? 0) / max) * 100, 8)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

export default CategoryBreakdownChart;

