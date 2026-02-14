import { useState, useEffect } from "react";

export default function Createpostcard({
  content,
  setContent,
  platform,
  setPlatform,
  scheduledTime,
  setScheduledTime,
  mediaFile,
  setMediaFile,
  resetFileKey,
  createError,
  createLoading,
  onSubmit,
  plan,
  postsUsed,
  freePlanLimit,
  defaultDatetime,
}) {
  const atLimit = plan === "free" && postsUsed >= freePlanLimit;
  const isImage = mediaFile?.type?.startsWith("image/");
  const isVideo = mediaFile?.type?.startsWith("video/");
  const [mediaPreview, setMediaPreview] = useState(null);

  useEffect(() => {
    if (!mediaFile) {
      queueMicrotask(() => setMediaPreview(null));
      return;
    }
    const url = URL.createObjectURL(mediaFile);
    queueMicrotask(() => setMediaPreview(url));
    return () => URL.revokeObjectURL(url);
  }, [mediaFile]);

  return (
    <div className="rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900/90 to-zinc-900/50 shadow-xl shadow-black/20 overflow-hidden">
      <div className="px-6 py-5 border-b border-zinc-800/80 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </span>
        <div>
          <h2 className="text-lg font-semibold text-white">Create post</h2>
          <p className="text-sm text-zinc-500">Schedule a new post to your connected platforms</p>
        </div>
      </div>
      <form onSubmit={onSubmit} className="p-6 space-y-5">
        {createError && (
          <div className="rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 text-sm flex items-center gap-2">
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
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
            className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-zinc-700/50 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/50 transition-all resize-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-zinc-400 mb-2">
            Image or video (optional)
          </label>
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-zinc-950/80 border border-zinc-700/50 border-dashed text-zinc-500 hover:border-indigo-500/50 hover:text-indigo-400 cursor-pointer transition-all shrink-0">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm font-medium">Choose file</span>
              <input
                key={resetFileKey}
                type="file"
                accept="image/*,video/*"
                className="sr-only"
                onChange={(e) => setMediaFile(e.target.files?.[0] ?? null)}
              />
            </label>
            {mediaFile && (
              <div className="relative rounded-xl overflow-hidden border border-zinc-700/50 bg-zinc-950/80 max-w-xs">
                {isImage && mediaPreview && (
                  <img src={mediaPreview} alt="Post preview" className="w-full h-40 object-cover" />
                )}
                {isVideo && mediaPreview && (
                  <video src={mediaPreview} className="w-full h-40 object-cover" controls muted />
                )}
                {!isImage && !isVideo && (
                  <div className="w-full h-40 flex items-center justify-center text-zinc-500 text-sm">
                    {mediaFile.name}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setMediaFile(null)}
                  className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/60 hover:bg-red-500/80 text-white transition-colors"
                  aria-label="Remove media"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            )}
          </div>
          <p className="mt-1.5 text-xs text-zinc-500">Images and videos supported. Optional.</p>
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
              className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-zinc-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/50 transition-all"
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
              className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-zinc-700/50 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/50 transition-all [color-scheme:dark]"
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={createLoading || atLimit}
          className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-medium shadow-lg shadow-indigo-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2"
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
  );
}
