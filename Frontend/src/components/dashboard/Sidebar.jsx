import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 flex flex-col bg-zinc-900/98 border-r border-zinc-800/80 backdrop-blur-sm">
      <div className="p-6 border-b border-zinc-800/80">
        <Link to="/" className="inline-flex items-center gap-2 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-700 text-white shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-shadow">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 16h4m10 0h4M4 20h16M4 4h16" />
            </svg>
          </span>
          <span className="text-lg font-bold text-white tracking-tight group-hover:text-indigo-200 transition-colors">
            ContentOrbit
          </span>
        </Link>
      </div>

      <nav className="p-4 flex-1">
        <Link
          to="/dashboard"
          className="flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-500/15 text-indigo-400 font-medium border border-indigo-500/20 shadow-sm shadow-indigo-500/5 hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all"
        >
          <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z" />
          </svg>
          Dashboard
        </Link>
      </nav>

      <div className="p-4 border-t border-zinc-800/80 text-xs text-zinc-500">
        © {new Date().getFullYear()} ContentOrbit
      </div>
    </aside>
  );
}
