function ViewSwitcher({ view, onChange }) {
  const baseClass =
    "rounded-lg px-3 py-1.5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f88bf]/30";

  return (
    <div className="inline-flex items-center gap-1 rounded-xl border border-[#d7e5f2] bg-white p-1 shadow-sm">
      <button
        type="button"
        onClick={() => onChange("cards")}
        className={`${baseClass} ${
          view === "cards"
            ? "bg-[#1e4d7b] text-white shadow-sm"
            : "text-[#405b75] hover:bg-[#f2f7fc]"
        }`}
      >
        Cartes
      </button>
      <button
        type="button"
        onClick={() => onChange("table")}
        className={`${baseClass} ${
          view === "table"
            ? "bg-[#1e4d7b] text-white shadow-sm"
            : "text-[#405b75] hover:bg-[#f2f7fc]"
        }`}
      >
        Tableau
      </button>
    </div>
  );
}

export default ViewSwitcher;

