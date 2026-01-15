import React, { useState } from 'react';
import SnippetList from '../components/snippets/SnippetList';
import SnippetEditor from '../components/snippets/SnippetEditor';
import { Plus, Code as CodeIcon, Terminal } from 'lucide-react';

const Snippets = () => {
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [selectedSnippet, setSelectedSnippet] = useState(null);
    const [isCreating, setIsCreating] = useState(false);

    const handleSave = () => {
        setRefreshTrigger(prev => prev + 1);
        setIsCreating(false);
    };

    const startNew = () => {
        setSelectedSnippet(null);
        setIsCreating(true);
    };

    return (
        <div className="space-y-10 animate-fade-in h-full">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-bold text-white tracking-tight flex items-center gap-3">
                        <Terminal className="text-blue-400" />
                        Code Snippets
                    </h1>
                    <p className="text-gray-400 mt-2 text-sm font-medium">Your personal library of reusable code blocks.</p>
                </div>
                <div>
                    <button
                        onClick={startNew}
                        className="glass-button px-6 py-2.5 rounded-xl flex items-center gap-2 text-sm font-bold shadow-xl shadow-blue-500/10"
                    >
                        <Plus size={18} />
                        New Snippet
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* List Sidebar */}
                <div className="lg:col-span-1">
                    <SnippetList
                        refreshTrigger={refreshTrigger}
                        activeId={selectedSnippet?._id}
                        onSelect={(snippet) => {
                            setSelectedSnippet(snippet);
                            setIsCreating(false);
                        }}
                    />
                </div>

                {/* Editor Area */}
                <div className="lg:col-span-3">
                    {selectedSnippet || isCreating ? (
                        <div key={selectedSnippet?._id || 'new'}>
                            <SnippetEditor
                                onSave={handleSave}
                                initialData={selectedSnippet}
                            />
                        </div>
                    ) : (
                        <div className="h-[600px] glass-panel rounded-3xl border border-dashed border-white/10 flex flex-col items-center justify-center text-center p-12 space-y-6">
                            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center text-gray-700 animate-float">
                                <CodeIcon size={48} />
                            </div>
                            <div className="max-w-xs">
                                <h3 className="text-xl font-bold text-white mb-2">Editor Ready</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">Select a snippet from the list or create a new one to start coding.</p>
                            </div>
                            <button
                                onClick={startNew}
                                className="text-xs font-bold text-blue-400 px-6 py-3 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 transition-all uppercase tracking-widest"
                            >
                                Create first snippet
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Snippets;
