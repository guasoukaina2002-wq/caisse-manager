import { formatCurrency, formatDate } from "../../utils/transactions";

function Cards({ Data = [], data, onEdit, onDelete, emptyText, showType = false }) {
  const source = data ?? Data;
  const cards = Array.isArray(source) ? source : [];

  if (cards.length === 0) {
    return (
      <div className="mt-4 rounded-2xl border border-dashed border-[#cbdceb] bg-[#f8fbfe] p-8 text-center text-sm text-[#5d738b]">
        {emptyText ?? "Aucune donnee disponible."}
      </div>
    );
  }

  return (
    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {cards.map((element, index) => {
        const key = element.id ?? element._id ?? `card-${index}`;
        const date = element.date ?? element.created_at ?? null;
        const description = element.description ?? "Sans description";
        const amount = element.montant ?? element.amount ?? 0;
        const category = element.category ?? "Non categorise";
        const paymentType =
          element.payementType ??
          element.payement ??
          element.paymentType ??
          "-";
        const isCharge = element.type === "charge";

        return (
          <article
            key={key}
            className="rounded-2xl border border-[#d7e5f2] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-[#102741]">{description}</p>
                <p className="mt-1 text-xs text-[#5d738b]">{formatDate(date)}</p>
              </div>
              <p
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  isCharge
                    ? "bg-[#fff2f4] text-[#9b2e42]"
                    : "bg-[#ecf8f1] text-[#1f7a4f]"
                }`}
              >
                {showType ? (isCharge ? "Charge" : "Recette") : "Transaction"}
              </p>
            </div>

            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="rounded-full bg-[#eef5fc] px-3 py-1 text-xs font-semibold text-[#1e4d7b]">
                {category}
              </div>
              <div className="rounded-full bg-[#f4f7fb] px-3 py-1 text-xs font-semibold text-[#4b667f]">
                {paymentType}
              </div>
            </div>

            <div className="mb-4 rounded-xl bg-[#f8fbff] px-3 py-2 text-right">
              <p className="text-xs text-[#5d738b]">Montant</p>
              <p className="text-lg font-bold text-[#102741]">
                {formatCurrency(amount)}
              </p>
            </div>

            <div className="flex justify-end gap-2">
              {onEdit ? (
                <button
                  className="rounded-lg border border-[#d7e5f2] bg-white px-3 py-1.5 text-xs font-semibold text-[#1e4d7b] transition hover:bg-[#f2f7fc]"
                  onClick={() => onEdit(element)}
                >
                  Modifier
                </button>
              ) : null}

              {onDelete ? (
                <button
                  className="rounded-lg bg-[#d7415f] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#bf2e4b]"
                  onClick={() => onDelete(element.id)}
                >
                  Supprimer
                </button>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default Cards;
