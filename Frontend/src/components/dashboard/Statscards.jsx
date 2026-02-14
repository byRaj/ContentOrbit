export default function Statscards({ plan, postsUsed, remaining, loading }) {
  const cards = [
    {
      label: "Plan",
      value: loading ? "—" : plan,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h2.586M17 7V5a2 2 0 00-2-2H7a2 2 0 00-2 2v2m4 6h.01M12 12h.01" />
        </svg>
      ),
      className: "from-zinc-800/50 to-zinc-900/80 border-zinc-700/50 text-white",
    },
    {
      label: "Posts used",
      value: loading ? "—" : postsUsed,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      className: "from-zinc-800/50 to-zinc-900/80 border-zinc-700/50 text-white",
    },
    {
      label: "Remaining",
      value: loading ? "—" : remaining,
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      className: "from-indigo-500/10 to-indigo-600/5 border-indigo-500/20 text-indigo-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-2xl border bg-gradient-to-br ${card.className} p-5 shadow-xl shadow-black/20 transition hover:shadow-indigo-500/5 hover:border-zinc-600/50`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{card.label}</p>
              <p className="mt-2 text-2xl font-bold tabular-nums capitalize">{card.value}</p>
            </div>
            <div className="rounded-xl bg-white/5 p-2.5 text-zinc-400">{card.icon}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
