import React, { useEffect, useState } from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import { getFiles } from '../api/fileApi';
import { getSnippets } from '../api/snippetApi';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { FileText, Code, MessageSquare, ArrowUpRight, Plus, Clock, Zap, Folder } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({ files: 0, snippets: 0, folders: 0 });
    const [recentfiles, setRecentFiles] = useState([]);
    const [recentsnippets, setRecentSnippets] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const filesRes = await getFiles();
                const snippetsRes = await getSnippets();
                // Simulating folders count for now or fetch if API exists
                setStats({
                    files: filesRes.data.length,
                    snippets: snippetsRes.data.length,
                    folders: 4 // Placeholder for demo
                });
                setRecentFiles(filesRes.data.slice(0, 3));
                setRecentSnippets(snippetsRes.data.slice(0, 3));
            } catch (e) {
                console.error("Failed to load dashboard data");
            }
        };
        fetchData();
    }, []);

    const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className="space-y-10 animate-fade-in">
            {/* 1. Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <p className="text-emerald-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        {currentDate}
                    </p>
                    <h1 className="text-4xl font-bold text-white tracking-tight">
                        Welcome back, <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">{user?.name}</span>
                    </h1>
                    <p className="text-gray-400 mt-2 text-sm max-w-md font-medium leading-relaxed">
                        Here's an overview of your productivity today. You have {stats.files} files and {stats.snippets} snippets saved.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="glass-button px-6 py-3 rounded-xl flex items-center gap-2 text-sm font-bold shadow-xl shadow-blue-500/10">
                        <Plus size={18} />
                        New Project
                    </button>
                </div>
            </div>

            {/* 2. Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-card p-6 rounded-2xl animate-scale-in stagger-1">
                    <div className="flex justify-between items-start mb-6">
                        <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400 border border-emerald-500/20 shadow-inner">
                            <Folder size={24} />
                        </div>
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full uppercase tracking-wider">
                            Active
                        </span>
                    </div>
                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider">Total Folders</h3>
                    <p className="text-3xl font-bold text-white mt-1">{stats.folders}</p>
                </div>

                <div className="glass-card p-6 rounded-2xl animate-scale-in stagger-2">
                    <div className="flex justify-between items-start mb-6">
                        <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/20 shadow-inner">
                            <FileText size={24} />
                        </div>
                        <span className="text-[10px] font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-full uppercase tracking-wider">
                            +12.5%
                        </span>
                    </div>
                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider">Total Files</h3>
                    <p className="text-3xl font-bold text-white mt-1">{stats.files}</p>
                </div>

                <div className="glass-card p-6 rounded-2xl animate-scale-in stagger-3">
                    <div className="flex justify-between items-start mb-6">
                        <div className="p-3 bg-teal-500/10 rounded-xl text-teal-400 border border-teal-500/20 shadow-inner">
                            <Code size={24} />
                        </div>
                        <span className="text-[10px] font-bold text-green-400 bg-green-400/10 px-2 py-1 rounded-full uppercase tracking-wider">
                            +5.2%
                        </span>
                    </div>
                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider">Code Snippets</h3>
                    <p className="text-3xl font-bold text-white mt-1">{stats.snippets}</p>
                </div>

                <div className="glass-card p-6 rounded-2xl animate-scale-in stagger-4">
                    <div className="flex justify-between items-start mb-6">
                        <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400 border border-cyan-500/20 shadow-inner">
                            <Zap size={24} />
                        </div>
                        <span className="text-[10px] font-bold text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded-full uppercase tracking-wider">
                            Live
                        </span>
                    </div>
                    <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider">AI Assistant</h3>
                    <p className="text-3xl font-bold text-white mt-1">Enabled</p>
                </div>
            </div>

            {/* 3. Content Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-12">
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            Activity
                        </h2>
                        <Link to="/files" className="text-xs font-bold text-emerald-400 hover:text-white transition-all uppercase tracking-widest">
                            View all history
                        </Link>
                    </div>

                    <div className="glass-panel rounded-2xl p-2 animate-slide-up stagger-5 border border-white/5 shadow-2xl">
                        {recentfiles.length === 0 && recentsnippets.length === 0 ? (
                            <div className="py-20 text-center space-y-4">
                                <div className="p-4 bg-white/5 rounded-full w-20 h-20 mx-auto flex items-center justify-center text-gray-600">
                                    <Clock size={40} />
                                </div>
                                <p className="text-gray-500 font-medium">No recent activity detected.</p>
                                <Link to="/files">
                                    <button className="text-xs font-bold text-blue-400 px-4 py-2 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 transition-all border border-blue-500/20">
                                        Upload your first file
                                    </button>
                                </Link>
                            </div>
                        ) : (
                            <div className="divide-y divide-white/[0.03]">
                                {[...recentfiles, ...recentsnippets].map((item, idx) => (
                                    <div key={idx} className="p-5 flex items-center justify-between hover:bg-white/[0.02] transition-all group rounded-xl">
                                        <div className="flex items-center gap-5">
                                            <div className={`p-3 rounded-xl ${item.language ? 'bg-teal-500/10 text-teal-400' : 'bg-emerald-500/10 text-emerald-400'} group-hover:scale-110 transition-transform shadow-inner`}>
                                                {item.language ? <Code size={20} /> : <FileText size={20} />}
                                            </div>
                                            <div>
                                                <p className="text-white font-semibold text-sm group-hover:text-emerald-400 transition-colors">{item.name || item.title}</p>
                                                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1 flex items-center gap-2">
                                                    {item.language ? 'Snippet' : 'File'} • {item.language || (item.size ? `${(item.size / 1024).toFixed(1)} KB` : '12 MB')}
                                                </p>
                                            </div>
                                        </div>
                                        <button className="p-2 text-gray-500 hover:text-white transition-colors">
                                            <ArrowUpRight size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-10">
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-white">Smart Tools</h2>
                        <div className="grid grid-cols-1 gap-4">
                            <Link to="/ai/chat" className="glass-card p-5 rounded-2xl group border border-emerald-500/10 hover:border-emerald-500/30 transition-all">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                                        <MessageSquare size={22} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm text-white">Interactive Chat</h3>
                                        <p className="text-[11px] text-gray-400 mt-0.5">Real-time AI assistance</p>
                                    </div>
                                </div>
                            </Link>

                            <Link to="/ai/explain" className="glass-card p-5 rounded-2xl group border border-teal-500/10 hover:border-teal-500/30 transition-all">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-white shadow-lg shadow-teal-500/20 group-hover:scale-105 transition-transform">
                                        <Zap size={22} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-sm text-white">Code Explainer</h3>
                                        <p className="text-[11px] text-gray-400 mt-0.5">Understand complex logic</p>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* Storage Card */}
                    <div className="glass-panel p-6 rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/10 to-transparent relative overflow-hidden group">
                        <div className="absolute -top-10 -right-10 w-24 h-24 bg-emerald-500/20 rounded-full blur-2xl group-hover:bg-emerald-500/30 transition-all"></div>
                        <div className="relative z-10">
                            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-1 rounded-lg">High Capacity</span>
                            <h3 className="text-white font-bold mt-4 mb-2">100GB Storage Active</h3>
                            <p className="text-xs text-gray-400 leading-relaxed mb-6">
                                Your account has been upgraded to 100GB of secure storage. Upload massive projects and folders with zero limits.
                            </p>
                            <button className="w-full py-3 glass-button rounded-xl text-xs font-bold uppercase tracking-wider">
                                Manage Subscription
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
