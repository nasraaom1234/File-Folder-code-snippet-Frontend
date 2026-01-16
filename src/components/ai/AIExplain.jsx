import React, { useState } from 'react';
import { explainCode } from '../../api/aiApi';
import { createSnippet } from '../../api/snippetApi';
import { Zap, Code, Layout, Copy, Check, Sparkles, RotateCcw, Library } from 'lucide-react';
import AILanguageSelector from './AILanguageSelector';

const AIExplain = () => {
  const [code, setCode] = useState(() => localStorage.getItem('snippet_ai_explain_code') || '');
  const [explanation, setExplanation] = useState(() => localStorage.getItem('snippet_ai_explain_result') || '');
  const [loading, setLoading] = useState(false);
  const [language, setLanguage] = useState('English');
  const [copied, setCopied] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('snippet_ai_explain_code', code);
    localStorage.setItem('snippet_ai_explain_result', explanation);
  }, [code, explanation]);

  const handleSave = async () => {
    if (!explanation) return;
    setSaveLoading(true);
    try {
      await createSnippet({
        title: `AI Logic: ${code.substring(0, 30)}...`,
        code: explanation,
        language: 'markdown',
        tags: ['AI', 'Explanation']
      });
      alert('Saved to your Library! 📚');
    } catch (error) {
      alert('Failed to save to library.');
    } finally {
      setSaveLoading(false);
    }
  };

  const handleExplain = async () => {
    if (!code.trim() || loading) return;
    setLoading(true);
    try {
      const res = await explainCode(code, language);
      setExplanation(res.data.reply);
    } catch (error) {
      setExplanation(error.response?.data?.reply || "Failed to generate explanation.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(explanation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-fade-in p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-4">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-2xl bg-teal-500/10 flex items-center justify-center text-teal-400 border border-teal-500/20 shadow-2xl">
            <Zap size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Code Explainer</h2>
            <p className="text-gray-400 mt-1 text-sm font-medium">Deep semantic analysis powered by OpenAI.</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              setCode('');
              setExplanation('');
            }}
            className="p-3 rounded-xl bg-white/5 text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-all border border-white/10"
            title="Clear All"
          >
            <RotateCcw size={20} />
          </button>
          <AILanguageSelector current={language} onChange={setLanguage} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Area */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <Code size={14} className="text-teal-500" /> Source Snippet
            </label>
            <span className="text-[10px] text-gray-700 font-bold uppercase tracking-widest">{code.length} characters</span>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-[32px] blur opacity-50 group-hover:opacity-100 transition-opacity"></div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste your code here for a deep dive..."
              className="w-full h-[500px] bg-black/60 border border-white/10 rounded-[28px] p-8 text-sm font-mono text-gray-300 focus:outline-none focus:border-teal-500/50 transition-all relative z-10 scrollbar-hide shadow-2xl placeholder:text-gray-700 leading-relaxed"
            />
          </div>
          <button
            onClick={handleExplain}
            disabled={!code.trim() || loading}
            className="w-full glass-button py-5 rounded-2xl flex items-center justify-center gap-3 font-bold group shadow-xl shadow-teal-500/10 disabled:opacity-50 active:scale-[0.98] transition-all"
          >
            {loading ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="uppercase tracking-widest text-xs">Analyzing...</span>
              </div>
            ) : (
              <>
                <Sparkles size={18} className="text-teal-400 group-hover:rotate-12 transition-transform" />
                <span className="uppercase tracking-widest text-xs">Explain This Code</span>
              </>
            )}
          </button>
        </div>

        {/* Output Area */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] flex items-center gap-2">
              <Layout size={14} className="text-emerald-500" /> AI Insights
            </label>
            <div className="flex items-center gap-4">
              {explanation && (
                <>
                  <button
                    onClick={handleSave}
                    disabled={saveLoading}
                    className="text-[10px] font-black text-emerald-400 hover:text-white transition-all uppercase tracking-widest flex items-center gap-2 disabled:opacity-50"
                  >
                    {saveLoading ? <div className="w-3 h-3 border border-emerald-400 border-t-transparent animate-spin rounded-full"></div> : <Library size={12} />}
                    Save to Library
                  </button>
                  <div className="w-[1px] h-3 bg-white/10"></div>
                  <button
                    onClick={copyToClipboard}
                    className="text-[10px] font-black text-teal-400 hover:text-white transition-all uppercase tracking-widest flex items-center gap-2"
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </>
              )}
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-[32px] blur opacity-30 group-hover:opacity-60 transition-opacity"></div>
            <div className="w-full h-[560px] bg-white/[0.02] border border-white/5 rounded-[28px] p-8 overflow-y-auto relative z-10 scrollbar-hide shadow-inner">
              {!explanation && !loading ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-30 px-10">
                  <div className="p-5 bg-white/5 rounded-full">
                    <Zap size={40} />
                  </div>
                  <p className="text-sm font-medium text-gray-400">Jawaabaha AI-ga waxay halkan ka soo muuqan doonaan ka dib marka la falanqeeyo code-kaaga.</p>
                </div>
              ) : (
                <div className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap font-medium prose prose-invert max-w-none">
                  {explanation}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIExplain;