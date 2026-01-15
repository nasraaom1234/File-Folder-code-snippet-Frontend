import React, { useEffect, useState } from 'react';
import { getSnippets, deleteSnippet } from '../../api/snippetApi';
import { Code, Trash2, Calendar, FileCode, Search } from 'lucide-react';

const SnippetList = ({ refreshTrigger, onSelect, activeId }) => {
    const [snippets, setSnippets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchSnippets = async () => {
            try {
                const { data } = await getSnippets();
                setSnippets(data);
                if (data.length > 0 && !activeId && onSelect) {
                    onSelect(data[0]);
                }
            } catch (error) {
                console.error('Failed to fetch snippets');
            } finally {
                setLoading(false);
            }
        };
        fetchSnippets();
    }, [refreshTrigger]);

    const handleDelete = async (e, id) => {
        e.stopPropagation();
        if (window.confirm('Delete snippet?')) {
            try {
                await deleteSnippet(id);
                setSnippets(snippets.filter(s => s._id !== id));
            } catch (err) {
                alert('Delete failed');
            }
        }
    };

    const filteredSnippets = snippets.filter(s =>
        s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.language.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="glass-panel rounded-3xl h-[600px] flex flex-col overflow-hidden animate-slide-up">
            <div className="p-4 border-b border-white/5 space-y-4 bg-white/[0.02]">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                    <FileCode size={16} className="text-blue-400" />
                    My Snippets
                </h3>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-blue-500/50 transition-all placeholder-gray-700"
                    />
                    <Search size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-700" />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-hide p-2 space-y-1">
                {loading ? (
                    [1, 2, 3, 4].map(i => (
                        <div key={i} className="h-16 bg-white/[0.03] rounded-2xl animate-pulse mx-2"></div>
                    ))
                ) : filteredSnippets.length > 0 ? (
                    filteredSnippets.map((snippet) => (
                        <div
                            key={snippet._id}
                            onClick={() => onSelect(snippet)}
                            className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 group relative
                                ${activeId === snippet._id ? 'bg-blue-500/10 border border-blue-500/20' : 'hover:bg-white/[0.03] border border-transparent'}
                            `}
                        >
                            <div className="flex justify-between items-start gap-3">
                                <div className="min-w-0">
                                    <h4 className={`text-sm font-bold truncate transition-colors ${activeId === snippet._id ? 'text-blue-400' : 'text-gray-300 group-hover:text-white'}`}>
                                        {snippet.title}
                                    </h4>
                                    <div className="flex items-center gap-2 mt-1.5">
                                        <span className={`text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded ${activeId === snippet._id ? 'bg-blue-500/20 text-blue-400' : 'bg-white/5 text-gray-500'}`}>
                                            {snippet.language}
                                        </span>
                                        <span className="text-[9px] text-gray-700 flex items-center gap-1 font-bold">
                                            <Calendar size={10} />
                                            {new Date(snippet.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={(e) => handleDelete(e, snippet._id)}
                                    className="p-2 text-gray-700 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="py-20 text-center opacity-40">
                        <Code size={40} className="mx-auto mb-4" />
                        <p className="text-xs font-bold uppercase tracking-widest">No snippets</p>
                    </div>
                )}
            </div>

            <div className="p-4 bg-white/[0.02] border-t border-white/5">
                <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest text-center">
                    {filteredSnippets.length} Snippets Found
                </p>
            </div>
        </div>
    );
};

export default SnippetList;
