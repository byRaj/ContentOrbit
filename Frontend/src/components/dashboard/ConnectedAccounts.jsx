import { useEffect, useState } from "react";

const API_BASE = "http://127.0.0.1:8000/api";

const PLATFORMS = [
  { id: "twitter", name: "Twitter / X", connectPath: "accounts/twitter/connect/", available: true },
  { id: "instagram", name: "Instagram", connectPath: null, available: false },
];

export default function ConnectedAccounts({ token }) {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [disconnecting, setDisconnecting] = useState(null);

  useEffect(() => {
    if (!token) return;
    fetch(`${API_BASE}/accounts/`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setAccounts(Array.isArray(data) ? data : []))
      .catch(() => setAccounts([]))
      .finally(() => setLoading(false));
  }, [token]);

  const connectedPlatforms = accounts.map((a) => a.platform);
  const getAccount = (platform) => accounts.find((a) => a.platform === platform);

  const handleConnect = (platformId) => {
    const platform = PLATFORMS.find((p) => p.id === platformId);
    if (!platform?.connectPath || !token) return;
    const url = `${API_BASE}/${platform.connectPath}?token=${encodeURIComponent(token)}`;
    window.location.href = url;
  };

  const handleDisconnect = async (platformId) => {
    setDisconnecting(platformId);
    try {
      const res = await fetch(`${API_BASE}/accounts/${platformId}/disconnect/`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) setAccounts((prev) => prev.filter((a) => a.platform !== platformId));
    } finally {
      setDisconnecting(null);
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900/90 to-zinc-900/50 shadow-xl shadow-black/20 overflow-hidden">
        <div className="px-6 py-5 border-b border-zinc-800/80">
          <h2 className="text-lg font-semibold text-white">Connected accounts</h2>
          <p className="text-sm text-zinc-500">Link accounts to post directly</p>
        </div>
        <div className="p-6 flex items-center justify-center gap-2 text-zinc-500">
          <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Loading…
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900/90 to-zinc-900/50 shadow-xl shadow-black/20 overflow-hidden">
      <div className="px-6 py-5 border-b border-zinc-800/80 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        </span>
        <div>
          <h2 className="text-lg font-semibold text-white">Connected accounts</h2>
          <p className="text-sm text-zinc-500">Link your social accounts to post directly</p>
        </div>
      </div>
      <div className="p-6 space-y-4">
        {PLATFORMS.map((platform) => {
          const connected = connectedPlatforms.includes(platform.id);
          const account = getAccount(platform.id);
          return (
            <div
              key={platform.id}
              className="flex items-center justify-between rounded-xl border border-zinc-700/50 bg-zinc-950/60 p-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">
                  {platform.id === "twitter" && (
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  )}
                  {platform.id === "instagram" && (
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  )}
                </span>
                <div>
                  <p className="font-medium text-white">{platform.name}</p>
                  {connected && account?.username && (
                    <p className="text-sm text-zinc-500">@{account.username}</p>
                  )}
                </div>
              </div>
              <div>
                {connected ? (
                  <button
                    type="button"
                    onClick={() => handleDisconnect(platform.id)}
                    disabled={disconnecting === platform.id}
                    className="px-4 py-2 rounded-lg border border-zinc-600 text-zinc-400 hover:bg-zinc-800 hover:text-white text-sm font-medium transition-colors disabled:opacity-50"
                  >
                    {disconnecting === platform.id ? "Disconnecting…" : "Disconnect"}
                  </button>
                ) : platform.available && platform.connectPath ? (
                  <button
                    type="button"
                    onClick={() => handleConnect(platform.id)}
                    className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
                  >
                    Connect
                  </button>
                ) : (
                  <span className="text-xs text-zinc-500">Coming soon</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
