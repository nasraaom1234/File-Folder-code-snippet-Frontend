import React, { useState } from 'react';
import { improveCode } from '../../api/aiApi';
import { Sparkles, Code, RotateCcw, Copy, Check, MessageSquare } from 'lucide-react';
import AILanguageSelector from './AILanguageSelector';

const AIImprove = () => {
  const [code, setCode] = useState(() => localStorage.getItem('snippet_ai_improve_code') || '');
  const [improvedCode, setImprovedCode] = useState(() => localStorage.getItem('snippet_ai_improve_result') || '');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('English');
  const [copied, setCopied] = useState(false);

  // Persistence
  React.useEffect(() => {
    localStorage.setItem('snippet_ai_improve_code', code);
    localStorage.setItem('snippet_ai_improve_result', improvedCode);
  }, [code, improvedCode]);

  const handleImprove = async () => {
    if (!code.trim() || loading) return;
    setLoading(true);
    try {
      const res = await improveCode(code, language);
      setImprovedCode(res.data.reply);
    } catch (error) {
      setImprovedCode(error.response?.data?.reply || "Error improving code.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(improvedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-fade-in p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-4">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20 shadow-2xl">
            <Sparkles size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">AI Optimizer</h2>
            <p className="text-gray-400 mt-1 text-sm font-medium">Refactor and refine your logic with OpenAI GPT.</p>
          </div>
        </div>
        <AILanguageSelector current={language} onChange={setLanguage} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Area */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <Code size={14} className="text-cyan-500" /> Original Logic
            </label>
            <button
              onClick={() => {
                setCode('');
                setImprovedCode('');
              }}
              className="text-[10px] font-black text-gray-600 hover:text-white transition-all uppercase tracking-widest flex items-center gap-2"
            >
              <RotateCcw size={12} /> Clear
            </button>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Paste your messy code here..."
            className="w-full h-[500px] bg-black/40 border border-white/5 rounded-[32px] p-8 text-sm font-mono text-gray-400 focus:outline-none focus:border-cyan-500/30 transition-all relative z-10 scrollbar-hide shadow-inner"
          />
          <button
            onClick={handleImprove}
            disabled={!code.trim() || loading}
            className="w-full bg-gradient-to-r from-cyan-600 to-emerald-600 py-5 rounded-2xl flex items-center justify-center gap-3 font-bold group shadow-xl shadow-cyan-500/10 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50"
          >
            {loading ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span className="uppercase tracking-widest text-xs text-white">Refactoring...</span>
              </div>
            ) : (
              <>
                <Sparkles size={18} className="text-white group-hover:rotate-12 transition-transform" />
                <span className="uppercase tracking-widest text-xs text-white">Optimize Snippet</span>
              </>
            )}
          </button>
        </div>

        {/* Output Area (Modern Card) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <MessageSquare size={14} className="text-emerald-500" /> Refactored Version
            </label>
            {improvedCode && (
              <button
                onClick={copyToClipboard}
                className="text-[10px] font-black text-cyan-400 hover:text-white transition-all uppercase tracking-widest flex items-center gap-2"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                {copied ? 'Result Saved' : 'Copy Solution'}
              </button>
            )}
          </div>
          <div className="w-full h-[560px] glass-panel-dark border border-emerald-500/10 rounded-[32px] p-8 overflow-y-auto scrollbar-hide">
            {!improvedCode && !loading ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-40 px-10">
                <div className="w-20 h-20 bg-emerald-500/5 rounded-3xl flex items-center justify-center text-emerald-500 border border-emerald-500/10">
                  <Sparkles size={32} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Diyaar u ah Horumarka</h4>
                  <p className="text-[11px] text-gray-500 font-medium mt-2 leading-relaxed">Ku dar code-kaaga bidixda, ka dibna dooro luqadda aad rabto in lagugu sharxo.</p>
                </div>
              </div>
            ) : (
              <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap font-medium">
                {improvedCode}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIImprove;