import { useState, useEffect } from "react";

function PlatformIcon({ platform }) {
  if (platform === "instagram")
    return (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
    );
  if (platform === "twitter")
    return (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
    );
  return null;
}

function StatusBadge({ status }) {
  const s = (status || "scheduled").toLowerCase();
  const styles = {
    scheduled: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    published: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    failed: "bg-red-500/15 text-red-400 border-red-500/30",
    draft: "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
  };
  const style = styles[s] || styles.draft;
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium capitalize ${style}`}>
      {s}
    </span>
  );
}

const CardHeader = () => (
  <div className="px-6 py-5 border-b border-zinc-800/80 flex items-center gap-3">
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    </span>
    <div>
      <h2 className="text-lg font-semibold text-white">Your posts</h2>
      <p className="text-sm text-zinc-500">Scheduled and published</p>
    </div>
  </div>
);

const API_BASE = "http://127.0.0.1:8000/api";

export default function Postlist({ posts, postsLoading, postsError, token, onPostUpdated }) {
  const [connectedPlatforms, setConnectedPlatforms] = useState([]);
  const [publishingId, setPublishingId] = useState(null);

  useEffect(() => {
    if (!token) return;
    fetch(`${API_BASE}/accounts/`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setConnectedPlatforms((Array.isArray(data) ? data : []).map((a) => a.platform)))
      .catch(() => setConnectedPlatforms([]));
  }, [token]);

  const handlePublishNow = async (postId) => {
    if (!token || !onPostUpdated) return;
    setPublishingId(postId);
    try {
      const res = await fetch(`${API_BASE}/posts/${postId}/publish/`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.post) onPostUpdated(data.post);
    } finally {
      setPublishingId(null);
    }
  };

  if (postsLoading) {
    return (
      <div className="rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900/90 to-zinc-900/50 shadow-xl shadow-black/20 overflow-hidden">
        <CardHeader />
        <div className="p-8 flex flex-col items-center justify-center gap-4 text-zinc-500">
          <svg className="animate-spin h-8 w-8 text-indigo-400" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-sm">Loading posts…</p>
        </div>
      </div>
    );
  }

  if (postsError) {
    return (
      <div className="rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900/90 to-zinc-900/50 shadow-xl shadow-black/20 overflow-hidden">
        <CardHeader />
        <div className="p-6">
          <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 px-4 py-3 text-sm flex items-center gap-2">
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            {postsError}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900/90 to-zinc-900/50 shadow-xl shadow-black/20 overflow-hidden">
      <CardHeader />
      <div className="p-6">
        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-800/80 text-zinc-500 mb-4">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </span>
            <p className="text-zinc-400 font-medium">No posts yet</p>
            <p className="text-zinc-500 text-sm mt-1">Create your first post above to get started.</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {posts.map((post) => (
              <li
                key={post.id}
                className="rounded-xl border border-zinc-700/50 bg-zinc-950/60 p-4 hover:border-zinc-600 hover:bg-zinc-900/40 transition-all"
              >
                <p className="text-zinc-200 whitespace-pre-wrap leading-relaxed">{post.content}</p>
                {post.media_url && (
                  <div className="mt-3 rounded-lg overflow-hidden border border-zinc-700/50 max-h-48">
                    {/\.(mp4|webm|ogg|mov)(\?|$)/i.test(post.media_url) ? (
                      <video src={post.media_url} className="w-full max-h-48 object-contain" controls />
                    ) : (
                      <img src={post.media_url} alt="Post media" className="w-full max-h-48 object-contain" />
                    )}
                  </div>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-800/80 px-2.5 py-1 text-xs text-zinc-400">
                    <PlatformIcon platform={post.platform} />
                    <span className="capitalize">{post.platform}</span>
                  </span>
                  <StatusBadge status={post.status} />
                  {post.scheduled_time && (
                    <span className="text-xs text-zinc-500">
                      {new Date(post.scheduled_time).toLocaleString()}
                    </span>
                  )}
                  {post.status === "scheduled" &&
                    connectedPlatforms.includes(post.platform) &&
                    token && (
                      <button
                        type="button"
                        onClick={() => handlePublishNow(post.id)}
                        disabled={publishingId === post.id}
                        className="ml-auto px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium disabled:opacity-50"
                      >
                        {publishingId === post.id ? "Posting…" : "Post now"}
                      </button>
                    )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
