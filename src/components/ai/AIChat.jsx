import React, { useState, useRef, useEffect } from 'react';
import { askAI } from '../../api/aiApi';
import { Send, Bot, User } from 'lucide-react';
import AILanguageSelector from './AILanguageSelector';

const AIChat = () => {
    const [messages, setMessages] = useState(() => {
        const saved = localStorage.getItem('snippet_ai_chat_history');
        if (saved) {
            try {
                // Parse and convert string timestamps back to Date objects
                const parsed = JSON.parse(saved);
                return parsed.map(m => ({ ...m, timestamp: new Date(m.timestamp) }));
            } catch (e) {
                console.error("Failed to load history", e);
            }
        }
        return [
            { id: 1, role: 'ai', content: "Hello! I'm your AI coding assistant. I can help you with debugging, code explanation, or just general technical questions. How can I help you today?", timestamp: new Date() }
        ];
    });

    const [prompt, setPrompt] = useState('');
    const [loading, setLoading] = useState(false);
    const [language, setLanguage] = useState('English');
    const scrollRef = useRef(null);

    // Save to localStorage whenever messages change
    useEffect(() => {
        localStorage.setItem('snippet_ai_chat_history', JSON.stringify(messages));
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!prompt.trim() || loading) return;

        const userMsg = { id: Date.now(), role: 'user', content: prompt, timestamp: new Date() };
        setMessages(prev => [...prev, userMsg]);
        const currentPrompt = prompt;
        setPrompt('');
        setLoading(true);

        try {
            const res = await askAI(currentPrompt, language);
            const aiMsg = { id: Date.now() + 1, role: 'ai', content: res.data.reply, timestamp: new Date() };
            setMessages(prev => [...prev, aiMsg]);
        } catch (error) {
            const errorMsg = error.response?.data?.reply || "Sorry, I encountered an error connecting to the AI service.";
            setMessages(prev => [...prev, { id: Date.now() + 1, role: 'error', content: errorMsg, timestamp: new Date() }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-140px)] animate-fade-in max-w-5xl mx-auto w-full">
            {/* toolbar */}
            <div className="glass-panel p-5 rounded-t-[32px] border-b border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 px-10">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary border border-brand-primary/20 shadow-lg shadow-brand-primary/5">
                        <Bot size={28} />
                    </div>
                    <div>
                        <h3 className="text-sm font-black text-white uppercase tracking-widest leading-none">Snippet AI</h3>
                        <div className="flex items-center gap-2 mt-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-glow shadow-emerald-500/50"></div>
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">GPT-4o Mini Active</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <AILanguageSelector current={language} onChange={setLanguage} />
                </div>
            </div>

            {/* Chat Container */}
            <div
                ref={scrollRef}
                className="flex-1 glass-panel border-y-0 overflow-y-auto p-10 space-y-10 scroll-smooth scrollbar-hide bg-white/[0.01]"
            >
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}>
                        <div className={`flex gap-5 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border shadow-lg transition-all
                                ${msg.role === 'user' ? 'bg-brand-primary/10 text-brand-primary border-brand-primary/20 hover:scale-105' :
                                    msg.role === 'error' ? 'bg-red-400/10 text-red-400 border-red-400/20' :
                                        'bg-dark-800 text-gray-300 border-white/10 hover:scale-105'}
                             `}>
                                {msg.role === 'user' ? <User size={24} /> : <Bot size={24} />}
                            </div>
                            <div className={`space-y-2 ${msg.role === 'user' ? 'items-end text-right' : 'items-start text-left'}`}>
                                <div className={`p-5 rounded-[24px] shadow-2xl transition-all duration-300 backdrop-blur-sm
                                    ${msg.role === 'user' ? 'bg-brand-primary text-white rounded-tr-none shadow-brand-primary/10' :
                                        msg.role === 'error' ? 'bg-red-400/10 text-red-200 rounded-tl-none border border-red-400/30' :
                                            'bg-white/5 text-gray-200 rounded-tl-none border border-white/10'}
                                 `}>
                                    <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                                </div>
                                <p className="text-[10px] text-gray-600 font-black uppercase tracking-widest px-2 opacity-60">
                                    {msg.role === 'user' ? 'You' : 'Snippet AI'} • {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start animate-fade-in">
                        <div className="flex gap-5 items-center">
                            <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary border border-brand-primary/20 animate-pulse">
                                <Bot size={24} />
                            </div>
                            <div className="flex gap-2 p-5 rounded-[24px] rounded-tl-none bg-white/5 border border-white/10 shadow-xl">
                                <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce [animation-delay:0.2s]"></div>
                                <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce [animation-delay:0.4s]"></div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="glass-panel p-8 rounded-b-[32px] border-t border-white/5 bg-dark-900/40 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent"></div>
                <form onSubmit={handleSubmit} className="relative group max-w-4xl mx-auto">
                    <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary/20 to-brand-secondary/20 blur opacity-0 group-focus-within:opacity-100 transition-opacity rounded-3xl pointer-events-none"></div>
                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Ask Snippet AI anything..."
                        className="w-full bg-black/60 border border-white/10 rounded-2xl px-8 py-6 text-[15px] text-white focus:outline-none focus:border-brand-primary/50 focus:ring-4 focus:ring-brand-primary/5 transition-all relative z-10 pr-20 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] placeholder:text-gray-600 font-medium"
                    />
                    <button
                        type="submit"
                        disabled={!prompt.trim() || loading}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-xl bg-brand-primary text-white flex items-center justify-center hover:bg-brand-primary/90 disabled:bg-gray-800 disabled:text-gray-600 transition-all z-20 shadow-xl shadow-brand-primary/20 active:scale-95 hover:scale-105"
                    >
                        <Send size={22} className={loading ? 'animate-ping' : ''} />
                    </button>
                </form>
                <div className="flex items-center justify-center gap-6 mt-5 opacity-40">
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em]">OpenAI Powered</span>
                    <div className="w-1 h-1 rounded-full bg-gray-600"></div>
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em]">Multilingual</span>
                    <div className="w-1 h-1 rounded-full bg-gray-600"></div>
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-[0.2em]">GPT-4o Mini</span>
                </div>
            </div>
        </div>
    );
};

export default AIChat;
