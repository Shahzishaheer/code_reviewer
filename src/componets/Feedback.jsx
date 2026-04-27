import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Copy, CopyCheck } from "lucide-react";


export default function Feedback({ feedback, loading }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");

  const handleCopy = async () => {
    if (!feedback) return;

    try {
      await navigator.clipboard.writeText(feedback);
      setCopied(true);
      setCopyError("");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyError("Could not copy. Please copy manually.");
    }
  };

  return (
    <div className="flex flex-col h-full">
      <label className="mb-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
        AI Professional Feedback
      </label>

      <div className="flex-grow p-6 bg-slate-900/80 border border-slate-800 rounded-2xl overflow-y-auto max-h-[530px] shadow-2xl custom-scrollbar relative">
        {feedback && !loading ? (
          <button
            type="button"
            onClick={handleCopy}
            className="absolute top-4 right-4 inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-700 bg-slate-800/90 text-slate-200 hover:bg-slate-700 transition-colors"
            aria-label="Copy feedback"
          >
            {copied ? <CopyCheck className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            {copied ? "Copied" : "Copy"}
          </button>
        ) : null}

        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/60 backdrop-blur-sm z-10 rounded-2xl">
            <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-cyan-400 font-mono text-sm animate-pulse">
              Thinking like a Senior Dev...
            </p>
          </div>
        ) : null}

        {feedback ? (
          <div className="prose prose-invert prose-cyan max-w-none text-slate-300">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {feedback}
            </ReactMarkdown>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-4 opacity-50">
            <svg
              className="w-16 h-16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1"
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9l-.707.707M12 18a6 6 0 100-12 6 6 0 000 12z"
              />
            </svg>
            <p className="italic">Results will appear here after analysis.</p>
          </div>
        )}

        {copyError ? (
          <p className="mt-4 text-xs text-rose-400">{copyError}</p>
        ) : null}
      </div>
    </div>
  );
}
