function StatCard({ title, value, hint, icon, tone = "blue" }) {
  const tones = {
    blue: "border-[#d8e8f7] bg-[#f3f8fe] text-[#1e4d7b]",
    emerald: "border-[#d4eee2] bg-[#eefaf4] text-[#1f7a4f]",
    amber: "border-[#f4e5c8] bg-[#fff8ec] text-[#a06600]",
    rose: "border-[#f2d8dd] bg-[#fff3f5] text-[#9b2e42]",
  };

  const toneClass = tones[tone] ?? tones.blue;

  return (
    <article className={`rounded-2xl border p-4 shadow-sm ${toneClass}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-sm font-semibold">{title}</p>
        {icon ? <span className="text-xl">{icon}</span> : null}
      </div>

      <p className="text-2xl font-bold tracking-tight">{value}</p>
      {hint ? <p className="mt-1 text-xs opacity-80">{hint}</p> : null}
    </article>
  );
}

export default StatCard;

