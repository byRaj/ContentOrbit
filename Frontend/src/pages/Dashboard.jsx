import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { notifyAuthChange } from "../components/Navbar";

const API_BASE = "http://127.0.0.1:8000/api";
const FREE_PLAN_LIMIT = 5;

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [platform, setPlatform] = useState("instagram");
  const [scheduledTime, setScheduledTime] = useState("");
  const [userLoading, setUserLoading] = useState(true);
  const [postsLoading, setPostsLoading] = useState(true);
  const [userError, setUserError] = useState(null);
  const [postsError, setPostsError] = useState(null);
  const [createError, setCreateError] = useState("");
  const [createLoading, setCreateLoading] = useState(false);

  const token = localStorage.getItem("accessToken");

  useEffect(() => {
    if (!token) return;

    fetch(`${API_BASE}/auth/me/`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.status === 401) {
          localStorage.removeItem("accessToken");
          notifyAuthChange();
          navigate("/login", { replace: true });
          return null;
        }
        if (!res.ok) throw new Error("Failed to load profile");
        return res.json();
      })
      .then((data) => {
        if (data) setUser(data);
      })
      .catch(() => setUserError("Could not load your profile."))
      .finally(() => setUserLoading(false));
  }, [token, navigate]);

  useEffect(() => {
    if (!token) return;

    fetch(`${API_BASE}/posts/`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.status === 401) return [];
        if (!res.ok) throw new Error("Failed to load posts");
        return res.json();
      })
      .then((data) => setPosts(Array.isArray(data) ? data : []))
      .catch(() => setPostsError("Could not load posts."))
      .finally(() => setPostsLoading(false));
  }, [token]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    setCreateError("");
    setCreateLoading(true);

    const timeToSend = scheduledTime
      ? new Date(scheduledTime).toISOString()
      : new Date(Date.now() + 60 * 60 * 1000).toISOString();

    try {
      const response = await fetch(`${API_BASE}/posts/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          content,
          platform,
          scheduled_time: timeToSend,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setCreateError(data.error || data.detail || "Failed to create post.");
        return;
      }
      setPosts([data, ...posts]);
      setContent("");
      setScheduledTime("");
    } catch {
      setCreateError("Something went wrong. Please try again.");
    } finally {
      setCreateLoading(false);
    }
  };

  const plan = user?.profile?.plan || "free";
  const postsUsed = user?.profile?.posts_used_this_month ?? 0;
  const limit = plan === "free" ? FREE_PLAN_LIMIT : 999;
  const remaining = Math.max(0, limit - postsUsed);
  const usagePercent = limit > 0 ? Math.min(100, (postsUsed / limit) * 100) : 0;

  const defaultDatetime = () => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-zinc-900/95 border-r border-zinc-800 flex flex-col">
        <div className="p-6 border-b border-zinc-800">
          <span className="text-xl font-bold text-white tracking-tight">SocialScheduler</span>
        </div>
        <nav className="p-4 flex-1">
          <a
            href="/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-indigo-500/15 text-indigo-400 font-medium"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z" />
            </svg>
            Dashboard
          </a>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <header>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-zinc-400 mt-1">Manage your scheduled posts</p>
          </header>

          {/* Stats cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-5 shadow-lg">
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Plan</p>
              <p className="mt-1 text-lg font-semibold text-white capitalize">{userLoading ? "—" : plan}</p>
            </div>
            <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-5 shadow-lg">
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Posts used</p>
              <p className="mt-1 text-lg font-semibold text-white">{userLoading ? "—" : postsUsed}</p>
            </div>
            <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-5 shadow-lg">
              <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Remaining</p>
              <p className="mt-1 text-lg font-semibold text-indigo-400">{userLoading ? "—" : remaining}</p>
            </div>
          </div>

          {/* Usage progress bar */}
          <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 p-5 shadow-lg">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-zinc-400">Monthly usage</span>
              <span className="text-zinc-300">{postsUsed} / {limit}</span>
            </div>
            <div className="h-2 rounded-full bg-zinc-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                style={{ width: `${usagePercent}%` }}
              />
            </div>
          </div>

          {/* User/API errors */}
          {userError && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 text-sm flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {userError}
            </div>
          )}

          {/* Create post card */}
          <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 shadow-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-800">
              <h2 className="text-lg font-semibold text-white">Create post</h2>
              <p className="text-sm text-zinc-500 mt-0.5">Schedule a new post</p>
            </div>
            <form onSubmit={handleCreatePost} className="p-6 space-y-5">
              {createError && (
                <div className="rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 text-sm">
                  {createError}
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2" htmlFor="content">
                  Content
                </label>
                <textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="What's on your mind?"
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all resize-none"
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2" htmlFor="platform">
                    Platform
                  </label>
                  <select
                    id="platform"
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                  >
                    <option value="instagram">Instagram</option>
                    <option value="twitter">Twitter</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2" htmlFor="scheduled_time">
                    Schedule date & time
                  </label>
                  <input
                    id="scheduled_time"
                    type="datetime-local"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    min={defaultDatetime()}
                    className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all [color-scheme:dark]"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={createLoading || (plan === "free" && postsUsed >= FREE_PLAN_LIMIT)}
                className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg shadow-lg shadow-indigo-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {createLoading ? (
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                ) : (
                  "Schedule post"
                )}
              </button>
            </form>
          </div>

          {/* Posts list */}
          <div className="rounded-xl bg-zinc-900/80 border border-zinc-800 shadow-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-zinc-800">
              <h2 className="text-lg font-semibold text-white">Your posts</h2>
              <p className="text-sm text-zinc-500 mt-0.5">Scheduled and published</p>
            </div>
            <div className="p-6">
              {postsLoading ? (
                <div className="flex items-center justify-center py-12 gap-2 text-zinc-500">
                  <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Loading posts…
                </div>
              ) : postsError ? (
                <div className="rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-3 text-sm">
                  {postsError}
                </div>
              ) : posts.length === 0 ? (
                <div className="text-center py-12 text-zinc-500">
                  <p>No posts yet. Create your first one above.</p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {posts.map((post) => (
                    <li
                      key={post.id}
                      className="rounded-lg border border-zinc-800 bg-zinc-950/50 p-4 hover:border-zinc-700 transition-colors"
                    >
                      <p className="text-zinc-200 whitespace-pre-wrap">{post.content}</p>
                      <div className="mt-3 flex items-center gap-3 text-sm text-zinc-500">
                        <span className="capitalize">{post.platform}</span>
                        <span>·</span>
                        <span className="capitalize">{post.status || "scheduled"}</span>
                        {post.scheduled_time && (
                          <>
                            <span>·</span>
                            <span>{new Date(post.scheduled_time).toLocaleString()}</span>
                          </>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
