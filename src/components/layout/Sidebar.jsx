import React from 'react';
import { Link } from 'react-router-dom';
import { Home, FileText, Code, MessageSquare, Folder, Sparkles, Zap } from 'lucide-react';

const Sidebar = ({ isOpen }) => {
    const links = [
        { name: 'Dashboard', path: '/', icon: <Home size={20} /> },
        { name: 'Folders', path: '/folders', icon: <Folder size={20} /> },
        { name: 'Files', path: '/files', icon: <FileText size={20} /> },
        { name: 'Code Snippets', path: '/snippets', icon: <Code size={20} /> },
        { name: 'AI Chat', path: '/ai/chat', icon: <MessageSquare size={20} /> },
        { name: 'AI Explainer', path: '/ai/explain', icon: <Sparkles size={20} /> },
        { name: 'AI Optimizer', path: '/ai/improve', icon: <Zap size={20} /> },
    ];

    return (
        <aside className={`glass-panel w-72 h-screen fixed left-0 top-0 transition-all duration-500 ease-in-out z-50 flex flex-col ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
            <div className="p-8">
                <div className="flex items-center gap-3 mb-10">
                    <img src="/src/assets/logo.svg" alt="Logo" className="h-8 w-8" />
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">SnippetAI</span>
                </div>

                <nav className="space-y-2">
                    {links.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-400 hover:text-white transition-all duration-300 hover:bg-white/5 border border-transparent hover:border-white/10 group"
                        >
                            <span className="group-hover:text-emerald-400 group-hover:drop-shadow-[0_0_8px_rgba(16,185,129,0.5)] transition-all">
                                {link.icon}
                            </span>
                            <span className="font-medium">{link.name}</span>
                        </Link>
                    ))}
                </nav>
            </div>

            <div className="mt-auto p-6">
                <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-white/5">
                    <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider mb-2">Support</p>
                    <p className="text-sm text-gray-400 mb-4">Need help with something?</p>
                    <button className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm transition-all">
                        Contact Us
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
