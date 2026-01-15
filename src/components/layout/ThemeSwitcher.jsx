import React, { useState, useEffect } from 'react';
import { Palette } from 'lucide-react';

const themes = [
    { name: 'emerald', color: '#10b981', label: 'Emerald' },
    { name: 'blue', color: '#3b82f6', label: 'Blue' },
    { name: 'indigo', color: '#6366f1', label: 'Indigo' },
    { name: 'purple', color: '#8b5cf6', label: 'Purple' },
    { name: 'teal', color: '#14b8a6', label: 'Teal' },
    { name: 'lime', color: '#84cc16', label: 'Lime' },
    { name: 'orange', color: '#f97316', label: 'Orange' },
    { name: 'amber', color: '#f59e0b', label: 'Amber' },
    { name: 'gold', color: '#eab308', label: 'Gold' },
    { name: 'rose', color: '#f43f5e', label: 'Rose' },
    { name: 'crimson', color: '#e11d48', label: 'Crimson' },
];

const ThemeSwitcher = () => {
    const [currentTheme, setCurrentTheme] = useState(localStorage.getItem('theme') || 'emerald');
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (currentTheme === 'emerald') {
            document.documentElement.removeAttribute('data-theme');
        } else {
            document.documentElement.setAttribute('data-theme', currentTheme);
        }
        localStorage.setItem('theme', currentTheme);
    }, [currentTheme]);

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-brand-primary hover:border-brand-primary/30 transition-all flex items-center gap-2 group"
                title="Change Theme"
            >
                <Palette size={18} className="group-hover:rotate-12 transition-transform" />
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    ></div>
                    <div className="absolute right-0 mt-3 w-64 glass-panel border border-white/10 rounded-2xl p-3 z-50 shadow-2xl animate-scale-in origin-top-right">
                        <div className="p-2 border-b border-white/5 mb-3">
                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em]">Select Appearance</span>
                        </div>
                        <div className="grid grid-cols-1 gap-1">
                            {themes.map((theme) => (
                                <button
                                    key={theme.name}
                                    onClick={() => {
                                        setCurrentTheme(theme.name);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all
                    ${currentTheme === theme.name ? 'bg-white/10 text-white shadow-lg' : 'hover:bg-white/5 text-gray-400 hover:text-gray-200'}
                  `}
                                >
                                    <div
                                        className="w-4 h-4 rounded-full border border-white/20 shadow-inner group-hover:scale-110 transition-transform"
                                        style={{ backgroundColor: theme.color }}
                                    ></div>
                                    <span className="text-[11px] font-black uppercase tracking-widest">{theme.label}</span>
                                    {currentTheme === theme.name && (
                                        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse"></div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default ThemeSwitcher;
