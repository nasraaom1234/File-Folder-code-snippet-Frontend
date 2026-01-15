import React, { useState } from 'react';
import { askAI } from '../api/aiApi';
import { Sparkles, Hash, Terminal, BookOpen, ChevronRight, Play } from 'lucide-react';

const AIExplain = () => {
  const [code, setCode] = useState('');
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('javascript');
  const [lang, setLang] = useState('English');

  const handleExplain = async () => {
    if (!code.trim()) return;
    setLoading(true);
    try {
      const res = await askAI(`Explain this ${language} code in detail with bullet points: \n\n${code} (Please respond in ${lang})`);
      setExplanation(res.data.reply);
    } catch (err) {
      setExplanation(lang === 'Somali' ? "Waan ka xunnahay, khalad ayaa dhacay." : "Failed to generate explanation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-10 animate-fade-in max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-[0.2em]">
          <Sparkles size={12} />
          Neural Core AI
        </div>
        <h1 className="text-4xl font-bold text-white tracking-tight">Code Explainer</h1>
        <p className="text-gray-400 text-sm max-w-xl mx-auto font-medium">Demystify complex logic with human-readable explanations powered by advanced AI.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Input Card */}
        <div className="glass-panel rounded-[32px] overflow-hidden border border-white/5 flex flex-col shadow-2xl animate-scale-in">
          <div className="p-5 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-400/10 flex items-center justify-center text-blue-400">
                <Terminal size={18} />
              </div>
              <span className="text-xs font-bold text-white uppercase tracking-widest">Source Code</span>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-[10px] font-black text-emerald-400 outline-none uppercase tracking-widest cursor-pointer"
              >
                <option value="English">English</option>
                <option value="Somali">Somali</option>
              </select>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-[10px] font-black text-blue-400 outline-none uppercase tracking-widest cursor-pointer"
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
              </select>
            </div>
          </div>
          <div className="bg-black/20 p-6">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="// Paste your complex code here..."
              className="w-full h-80 bg-transparent font-mono text-sm text-gray-300 focus:outline-none resize-none leading-6 scrollbar-hide"
            />
          </div>
          <div className="p-6 bg-white/[0.01] border-t border-white/5">
            <button
              onClick={handleExplain}
              disabled={loading || !code.trim()}
              className="w-full glass-button py-4 rounded-2xl flex items-center justify-center gap-3 font-bold group shadow-xl shadow-blue-500/10"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  Analyzing Code...
                </>
              ) : (
                <>
                  <Play size={18} fill="currentColor" className="group-hover:scale-110 transition-transform" />
                  Explain Logic
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output Card */}
        <div className="space-y-6">
          <div className="flex items-center gap-4 px-2">
            <h2 className="text-xl font-bold text-white flex items-center gap-3">
              <BookOpen className="text-blue-400" />
              AI Insight
            </h2>
          </div>

          <div className="glass-panel rounded-[32px] min-h-[500px] border border-white/5 overflow-hidden flex flex-col shadow-2xl animate-slide-up stagger-1">
            {!explanation && !loading ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-12 opacity-30 select-none">
                <Sparkles size={64} className="mb-6" />
                <p className="text-sm font-bold uppercase tracking-widest">Waiting for input</p>
                <p className="text-xs mt-2">Analysis results will appear here</p>
              </div>
            ) : (
              <div className="p-8 space-y-6 overflow-y-auto max-h-[600px] scrollbar-hide">
                {explanation.split('\n').map((line, idx) => {
                  if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
                    return (
                      <div key={idx} className="flex gap-4 group animate-fade-in" style={{ animationDelay: `${idx * 100}ms` }}>
                        <div className="mt-1.5 shrink-0 w-2 h-2 rounded-full bg-blue-500 group-hover:scale-150 transition-transform shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                        <p className="text-gray-300 text-sm leading-relaxed">{line.replace(/^[-*]\s*/, '')}</p>
                      </div>
                    );
                  }
                  return <p key={idx} className="text-gray-400 text-sm leading-relaxed animate-fade-in">{line}</p>;
                })}
                {loading && (
                  <div className="space-y-4">
                    <div className="h-4 w-3/4 bg-white/5 rounded-full animate-pulse"></div>
                    <div className="h-4 w-1/2 bg-white/5 rounded-full animate-pulse delay-75"></div>
                    <div className="h-4 w-2/3 bg-white/5 rounded-full animate-pulse delay-150"></div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIExplain;