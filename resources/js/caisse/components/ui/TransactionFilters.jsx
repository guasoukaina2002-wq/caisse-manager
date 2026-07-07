function TransactionFilters({
  filters,
  onChange,
  categories = [],
  payments = [],
  searchPlaceholder = "Rechercher...",
}) {
  return (
    <div className="grid gap-3 rounded-2xl border border-[#d7e5f2] bg-white p-4 shadow-sm md:grid-cols-4">
      <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#4b667f]">
        Recherche
        <input
          type="text"
          value={filters.search}
          onChange={(event) => onChange("search", event.target.value)}
          placeholder={searchPlaceholder}
          className="rounded-xl border border-[#d2e1ef] px-3 py-2 text-sm font-medium text-[#102741] outline-none transition focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
        />
      </label>

      <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#4b667f]">
        Categorie
        <select
          value={filters.category}
          onChange={(event) => onChange("category", event.target.value)}
          className="rounded-xl border border-[#d2e1ef] bg-white px-3 py-2 text-sm font-medium text-[#102741] outline-none transition focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
        >
          <option value="">Toutes</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#4b667f]">
        Paiement
        <select
          value={filters.payement}
          onChange={(event) => onChange("payement", event.target.value)}
          className="rounded-xl border border-[#d2e1ef] bg-white px-3 py-2 text-sm font-medium text-[#102741] outline-none transition focus:border-[#2f88bf] focus:ring-4 focus:ring-[#2f88bf]/20"
        >
          <option value="">Tous</option>
          {payments.map((payment) => (
            <option key={payment} value={payment}>
              {payment}
            </option>
          ))}
        </select>
      </label>

      <div className="flex items-end">
        <button
          type="button"
          onClick={() => onChange("reset")}
          className="w-full rounded-xl border border-[#d7e5f2] bg-[#f7fbff] px-4 py-2 text-sm font-semibold text-[#1e4d7b] transition hover:bg-[#edf4fb]"
        >
          Reinitialiser
        </button>
      </div>
    </div>
  );
}

export default TransactionFilters;

