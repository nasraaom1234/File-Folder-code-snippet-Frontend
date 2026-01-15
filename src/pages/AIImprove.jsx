import React, { useState } from 'react';
import { askAI } from '../api/aiApi';
import { Sparkles, Zap, ChevronRight, Copy, Check, RotateCcw } from 'lucide-react';

const AIImprove = () => {
  const [original, setOriginal] = useState('');
  const [improved, setImproved] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleImprove = async () => {
    if (!original.trim()) return;
    setLoading(true);
    try {
      const res = await askAI(`Improve this code following best practices, performance, and readability. ONLY Output the code: \n\n${original}`);
      setImproved(res.data.reply);
    } catch (err) {
      setImproved("// Failed to generate improvement.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(improved);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-10 animate-fade-in h-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-2">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3">
            <Zap className="text-blue-400 fill-blue-400/20" />
            Code Optimizer
          </h1>
          <p className="text-gray-400 mt-2 text-sm font-medium">Refactor and optimize your code using industry standards.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => { setOriginal(''); setImproved(''); }}
            className="p-3 bg-white/5 border border-white/10 rounded-2xl text-gray-500 hover:text-white transition-all"
          >
            <RotateCcw size={20} />
          </button>
          <button
            onClick={handleImprove}
            disabled={loading || !original.trim()}
            className="glass-button px-8 py-3 rounded-2xl flex items-center gap-2 text-sm font-bold shadow-xl shadow-blue-500/10"
          >
            {loading ? 'Processing...' : 'Refactor Code'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100%-120px)] min-h-[600px]">
        {/* Original */}
        <div className="glass-panel flex flex-col rounded-[40px] border border-white/5 overflow-hidden animate-scale-in">
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] px-3 py-1 bg-white/5 rounded-full">Input</span>
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-white/10"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-white/10"></div>
            </div>
          </div>
          <textarea
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            placeholder="// Paste legacy or messy code here..."
            className="flex-1 bg-transparent p-10 font-mono text-sm text-gray-400 focus:outline-none resize-none leading-7 scrollbar-hide"
          />
        </div>

        {/* Improved */}
        <div className="glass-panel flex flex-col rounded-[40px] border border-blue-500/10 overflow-hidden relative shadow-2xl animate-scale-in [animation-delay:0.2s]">
          <div className="absolute inset-0 bg-blue-500/[0.02] pointer-events-none"></div>
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02] relative z-10">
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] px-3 py-1 bg-blue-400/10 rounded-full">Optimized</span>
            <button
              onClick={copyToClipboard}
              disabled={!improved}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all
                                ${copied ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-gray-500 hover:text-white'}
                            `}
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? 'Copied' : 'Copy Code'}
            </button>
          </div>

          <div className="flex-1 relative overflow-hidden group">
            {loading && (
              <div className="absolute inset-0 z-20 bg-dark-900/60 backdrop-blur-sm flex flex-col items-center justify-center p-12 text-center space-y-4">
                <div className="w-16 h-16 relative">
                  <div className="absolute inset-0 border-4 border-blue-500/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-blue-400 font-bold text-sm animate-pulse uppercase tracking-widest">Applying Neural Refactoring...</p>
              </div>
            )}
            {!improved && !loading ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-20 opacity-20">
                <Sparkles size={80} className="mb-8" />
                <p className="text-sm font-bold uppercase tracking-widest leading-relaxed">Optimization Ready<br />Refactored output will appear here</p>
              </div>
            ) : (
              <pre className="flex-1 p-10 font-mono text-sm text-blue-100 leading-7 overflow-y-auto scrollbar-hide animate-fade-in">
                {improved}
              </pre>
            )}
          </div>

          <div className="p-6 bg-white/[0.02] border-t border-white/5 flex items-center justify-center relative z-10">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                <span className="text-[9px] font-bold text-gray-600 uppercase tracking-widest">DRY Principles</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                <span className="text-[9px] font-bold text-gray-600 uppercase tracking-widest">Modern Syntax</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-500"></div>
                <span className="text-[9px] font-bold text-gray-600 uppercase tracking-widest">Performance+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIImprove;