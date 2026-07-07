import { formatCurrency } from "../../utils/transactions";

function MonthlyComparisonChart({
  recettesSeries = [],
  chargesSeries = [],
  title = "Evolution mensuelle",
}) {
  const maxValue = Math.max(
    1,
    ...recettesSeries.map((item) => Number(item.value ?? 0)),
    ...chargesSeries.map((item) => Number(item.value ?? 0))
  );

  return (
    <article className="rounded-2xl border border-[#d7e5f2] bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-[#102741]">{title}</h3>
        <div className="flex items-center gap-3 text-xs font-semibold text-[#4b667f]">
          <span className="inline-flex items-center gap-1">
            <i className="inline-block h-2.5 w-2.5 rounded-full bg-[#2f88bf]" />
            Recettes
          </span>
          <span className="inline-flex items-center gap-1">
            <i className="inline-block h-2.5 w-2.5 rounded-full bg-[#d7415f]" />
            Charges
          </span>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-3">
        {recettesSeries.map((recettePoint, index) => {
          const chargePoint = chargesSeries[index] ?? { value: 0, label: recettePoint.label };
          const recetteHeight = (Number(recettePoint.value ?? 0) / maxValue) * 100;
          const chargeHeight = (Number(chargePoint.value ?? 0) / maxValue) * 100;

          return (
            <div key={recettePoint.key} className="flex flex-col items-center gap-2">
              <div className="flex h-40 w-full items-end justify-center gap-1 rounded-xl bg-[#f5f9fd] p-2">
                <div
                  className="group relative w-4 rounded-t bg-[#2f88bf] transition hover:opacity-90"
                  style={{ height: `${Math.max(recetteHeight, 4)}%` }}
                  aria-label={`Recettes ${recettePoint.label}`}
                >
                  <div className="pointer-events-none absolute -top-8 left-1/2 hidden -translate-x-1/2 rounded bg-[#102741] px-2 py-1 text-[10px] font-semibold text-white group-hover:block">
                    {formatCurrency(recettePoint.value)}
                  </div>
                </div>
                <div
                  className="group relative w-4 rounded-t bg-[#d7415f] transition hover:opacity-90"
                  style={{ height: `${Math.max(chargeHeight, 4)}%` }}
                  aria-label={`Charges ${chargePoint.label}`}
                >
                  <div className="pointer-events-none absolute -top-8 left-1/2 hidden -translate-x-1/2 rounded bg-[#102741] px-2 py-1 text-[10px] font-semibold text-white group-hover:block">
                    {formatCurrency(chargePoint.value)}
                  </div>
                </div>
              </div>
              <p className="text-xs font-semibold text-[#4b667f]">
                {recettePoint.label}
              </p>
            </div>
          );
        })}
      </div>
    </article>
  );
}

export default MonthlyComparisonChart;

