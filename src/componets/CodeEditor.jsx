import React from "react";

const CodeEditor = ({ code, setCode, onReview, loading }) => {
  // Improvement: Handle Tab key indentation
  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const { selectionStart, selectionEnd } = e.target;
      const newCode =
        code.substring(0, selectionStart) +
        "  " + // adds two spaces
        code.substring(selectionEnd);

      setCode(newCode);

      // Reset cursor position (requires a timeout to happen after re-render)
      setTimeout(() => {
        e.target.selectionStart = e.target.selectionEnd = selectionStart + 2;
      }, 0);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <label htmlFor="code-input" className="sr-only">
          Paste your code here
        </label>
        <textarea
          id="code-input"
          className="w-full h-[400px] p-4 bg-slate-800 text-cyan-50 font-mono border border-slate-700 rounded-xl focus:ring-2 focus:ring-cyan-500 outline-none resize-y"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste your code here (e.g., JavaScript, Python, CSS)..."
          spellCheck="false" // Improvement: Disable spellcheck for code
        ></textarea>
      </div>

      <button
        onClick={onReview}
        disabled={loading || !code.trim()} // Improvement: Disable if empty
        className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-600 text-slate-900 font-bold py-4 rounded-xl transition-all disabled:opacity-50 shadow-lg disabled:cursor-not-allowed"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin text-lg">⏳</span> AI is Reviewing...
          </span>
        ) : (
          "Review My Code ✨"
        )}
      </button>
    </div>
  );
};
export default CodeEditor