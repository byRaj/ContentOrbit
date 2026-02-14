import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { notifyAuthChange } from "../components/Navbar";
import Sidebar from "../components/dashboard/Sidebar";
import Statscards from "../components/dashboard/Statscards";
import Usagebar from "../components/dashboard/Usagebar";
import ConnectedAccounts from "../components/dashboard/ConnectedAccounts";
import Createpostcard from "../components/dashboard/Createpostcard";
import Postlist from "../components/dashboard/Postlist";

const API_BASE = "http://127.0.0.1:8000/api";
const FREE_PLAN_LIMIT = 5;

function Dashboard() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [user, setUser] = useState(null);
  const [connectMessage, setConnectMessage] = useState(null);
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
  const [mediaFile, setMediaFile] = useState(null);
  const [resetFileKey, setResetFileKey] = useState(0);

  const token = localStorage.getItem("accessToken");

  /* ================= USER FETCH ================= */
  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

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
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => {
        if (data) setUser(data);
      })
      .catch(() => setUserError("Could not load your profile."))
      .finally(() => setUserLoading(false));
  }, [token, navigate]);

  /* ================= POSTS FETCH ================= */
  useEffect(() => {
    if (!token) return;

    fetch(`${API_BASE}/posts/`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then((data) => setPosts(Array.isArray(data) ? data : []))
      .catch(() => setPostsError("Could not load posts."))
      .finally(() => setPostsLoading(false));
  }, [token]);

  /* ================= CONNECT CALLBACK (URL params) ================= */
  useEffect(() => {
    const connected = searchParams.get("connected");
    const message = searchParams.get("message");
    if (connected === "twitter") {
      setConnectMessage({ type: "success", text: "Twitter connected successfully." });
      setSearchParams({}, { replace: true });
    } else if (connected === "error") {
      setConnectMessage({ type: "error", text: message || "Connection failed." });
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  /* ================= CREATE POST ================= */
  const handleCreatePost = async (e) => {
    e.preventDefault();
    setCreateError("");
    setCreateLoading(true);

    const timeToSend = scheduledTime
      ? new Date(scheduledTime).toISOString()
      : new Date(Date.now() + 60 * 60 * 1000).toISOString();

    try {
      let response;
      if (mediaFile) {
        const formData = new FormData();
        formData.append("content", content);
        formData.append("platform", platform);
        formData.append("scheduled_time", timeToSend);
        formData.append("media", mediaFile);
        response = await fetch(`${API_BASE}/posts/`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        });
      } else {
        response = await fetch(`${API_BASE}/posts/`, {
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
      }

      const data = await response.json();

      if (!response.ok) {
        setCreateError(data.error || data.detail || "Failed to create post.");
        return;
      }

      setPosts((prev) => [data, ...prev]);
      setContent("");
      setScheduledTime("");
      setMediaFile(null);
      setResetFileKey((k) => k + 1);
    } catch {
      setCreateError("Something went wrong. Please try again.");
    } finally {
      setCreateLoading(false);
    }
  };

  /* ================= PLAN LOGIC ================= */
  const plan = user?.profile?.plan || "free";
  const postsUsed = user?.profile?.posts_used_this_month ?? 0;
  const limit = plan === "free" ? FREE_PLAN_LIMIT : 999;
  const remaining = Math.max(0, limit - postsUsed);
  const usagePercent =
    limit > 0 ? Math.min(100, (postsUsed / limit) * 100) : 0;

  const defaultDatetime = () => {
    const d = new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex">
      {/* Subtle background gradient */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(99,102,241,0.08),transparent)]" aria-hidden />
      <div className="fixed right-0 top-0 bottom-0 w-1/3 pointer-events-none bg-gradient-to-l from-indigo-500/[0.02] to-transparent" aria-hidden />

      <Sidebar />

      <main className="flex-1 ml-64 p-8 relative">
        <div className="max-w-4xl mx-auto space-y-8">
          <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white">
                Dashboard
              </h1>
              <p className="text-zinc-500 mt-1.5 text-sm">
                Manage your scheduled posts and track usage
              </p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-800/80 border border-zinc-700/50 text-zinc-400 text-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              All systems operational
            </div>
          </header>

          {/* Stats */}
          <Statscards
            plan={plan}
            postsUsed={postsUsed}
            remaining={remaining}
            loading={userLoading}
          />

          {/* Usage Bar */}
          <Usagebar
            postsUsed={postsUsed}
            limit={limit}
            usagePercent={usagePercent}
          />

          {/* Connected accounts */}
          <ConnectedAccounts token={token} />

          {/* Connect success/error message */}
          {connectMessage && (
            <div
              className={`rounded-xl px-4 py-3 flex items-center justify-between ${
                connectMessage.type === "success"
                  ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                  : "bg-red-500/10 border border-red-500/30 text-red-400"
              }`}
            >
              <span className="text-sm">{connectMessage.text}</span>
              <button
                type="button"
                onClick={() => setConnectMessage(null)}
                className="text-current opacity-70 hover:opacity-100"
                aria-label="Dismiss"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          )}

          {/* User/API errors */}
          {userError && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 text-sm flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {userError}
            </div>
          )}

          {/* Create Post */}
          <Createpostcard
            content={content}
            setContent={setContent}
            platform={platform}
            setPlatform={setPlatform}
            scheduledTime={scheduledTime}
            setScheduledTime={setScheduledTime}
            mediaFile={mediaFile}
            setMediaFile={setMediaFile}
            resetFileKey={resetFileKey}
            createError={createError}
            createLoading={createLoading}
            onSubmit={handleCreatePost}
            plan={plan}
            postsUsed={postsUsed}
            freePlanLimit={FREE_PLAN_LIMIT}
            defaultDatetime={defaultDatetime}
          />

          {/* Posts List */}
          <Postlist
            posts={posts}
            postsLoading={postsLoading}
            postsError={postsError}
            token={token}
            onPostUpdated={(updated) =>
              setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
            }
          />
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
