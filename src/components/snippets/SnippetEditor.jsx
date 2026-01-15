import React, { useState } from 'react';
import { createSnippet } from '../../api/snippetApi';
import Input from '../common/Input';
import Button from '../common/Button';
import { Save, Code, Zap, Hash } from 'lucide-react';

const SnippetEditor = ({ onSave, initialData }) => {
    const [title, setTitle] = useState(initialData?.title || '');
    const [code, setCode] = useState(initialData?.code || '');
    const [language, setLanguage] = useState(initialData?.language || 'javascript');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createSnippet({ title, code, language });
            setTitle('');
            setCode('');
            if (onSave) onSave();
        } catch (error) {
            alert('Failed to save snippet');
        }
    };

    return (
        <div className="glass-panel rounded-3xl overflow-hidden shadow-2xl border border-white/5 flex flex-col h-[600px] animate-scale-in">
            {/* toolbar */}
            <div className="bg-white/[0.03] border-b border-white/5 p-4 flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                    <div className="flex gap-1.5 px-1">
                        <div className="w-3 h-3 rounded-full bg-red-400/20 border border-red-400/40"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-400/20 border border-yellow-400/40"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400/20 border border-green-400/40"></div>
                    </div>
                    <div className="h-4 w-[1px] bg-white/10 mx-2"></div>
                    <div className="flex-1 max-w-xs">
                        <input
                            placeholder="Snippet Title..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="bg-transparent border-none text-white font-bold text-sm focus:outline-none w-full placeholder-gray-600"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <select
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            className="appearance-none bg-white/5 border border-white/10 rounded-lg pl-3 pr-8 py-1.5 text-xs font-bold text-blue-400 outline-none hover:bg-white/10 transition-all uppercase tracking-wider cursor-pointer"
                        >
                            <option value="javascript">JavaScript</option>
                            <option value="python">Python</option>
                            <option value="html">HTML</option>
                            <option value="css">CSS</option>
                            <option value="typescript">TypeScript</option>
                            <option value="jsx">JSX</option>
                        </select>
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-blue-400/50">
                            <Hash size={12} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Code Area */}
            <div className="flex-1 relative flex">
                <div className="w-12 bg-black/20 border-r border-white/5 flex flex-col items-center py-4 text-[10px] font-mono text-gray-700 select-none">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <div key={i} className="h-6 flex items-center">{i + 1}</div>
                    ))}
                </div>
                <textarea
                    placeholder="// Your code goes here...
function example() {
  console.log('SnippetAI is awesome!');
}"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="flex-1 bg-transparent p-4 font-mono text-sm text-gray-300 focus:outline-none resize-none leading-6 scrollbar-hide"
                    spellCheck="false"
                />
            </div>

            {/* Footer Action */}
            <div className="p-4 bg-white/[0.02] border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Monospace Font • UTF-8</span>
                </div>
                <button
                    onClick={handleSubmit}
                    className="glass-button px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-500/20"
                >
                    <Save size={16} />
                    Save Changes
                </button>
            </div>
        </div>
    );
};

export default SnippetEditor;
