import { formatCurrency, formatDate } from "../../utils/transactions";

function TransactionsTable({
  rows = [],
  onEdit,
  onDelete,
  emptyText = "Aucune transaction trouvee.",
  showType = false,
}) {
  const hasActions = Boolean(onEdit || onDelete);

  if (!rows.length) {
    return (
      <div className="rounded-2xl border border-dashed border-[#cbdceb] bg-[#f8fbfe] px-6 py-10 text-center text-sm text-[#5d738b]">
        {emptyText}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#d7e5f2] bg-white shadow-sm">
      <div className="max-h-[33rem] overflow-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="sticky top-0 z-10 bg-[#f3f8fe] text-xs uppercase tracking-wide text-[#4b667f]">
            <tr>
              <th className="px-4 py-3">Description</th>
              <th className="px-4 py-3">Categorie</th>
              <th className="px-4 py-3">Paiement</th>
              {showType ? <th className="px-4 py-3">Type</th> : null}
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Montant</th>
              {hasActions ? <th className="px-4 py-3 text-right">Actions</th> : null}
            </tr>
          </thead>

          <tbody className="divide-y divide-[#edf4fb]">
            {rows.map((row) => (
              <tr key={row.id} className="text-[#102741] hover:bg-[#f8fbff]">
                <td className="px-4 py-3 font-semibold">{row.description}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-[#eef5fc] px-2.5 py-1 text-xs font-semibold text-[#1e4d7b]">
                    {row.category}
                  </span>
                </td>
                <td className="px-4 py-3">{row.payement}</td>
                {showType ? (
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        row.type === "charge"
                          ? "bg-[#fff2f4] text-[#9b2e42]"
                          : "bg-[#ecf8f1] text-[#1f7a4f]"
                      }`}
                    >
                      {row.type === "charge" ? "Charge" : "Recette"}
                    </span>
                  </td>
                ) : null}
                <td className="px-4 py-3">{formatDate(row.date)}</td>
                <td className="px-4 py-3 text-right font-bold">
                  {formatCurrency(row.montant)}
                </td>
                {hasActions ? (
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      {onEdit ? (
                        <button
                          type="button"
                          onClick={() => onEdit(row)}
                          className="rounded-lg border border-[#d7e5f2] bg-white px-3 py-1.5 text-xs font-semibold text-[#1e4d7b] transition hover:bg-[#f2f7fc]"
                        >
                          Modifier
                        </button>
                      ) : null}
                      {onDelete ? (
                        <button
                          type="button"
                          onClick={() => onDelete(row.id)}
                          className="rounded-lg bg-[#d7415f] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#bf2e4b]"
                        >
                          Supprimer
                        </button>
                      ) : null}
                    </div>
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionsTable;
