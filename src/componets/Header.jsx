import React from 'react'

const Header = () => {
  return (
    <header className="flex justify-between items-center mb-10 border-b border-slate-800 p-6">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center font-bold text-slate-900">
          D
        </div>
        <h1 className="text-2xl font-black tracking-tight text-white">
          DEBUG <span className="text-cyan-400">WITH AI</span>
        </h1>
      </div>
      <div className="flex gap-4 text-xs font-mono text-slate-500">
        <span className="hidden md:inline">● React 18</span>
        <span className="hidden md:inline">● Gemini 1.5 Flash</span>
        <span className="text-cyan-500">● Live Review</span>
      </div>
    </header>
  );
}

export default Header
