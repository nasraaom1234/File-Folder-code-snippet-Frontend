import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Menu, LogOut } from 'lucide-react';
import ThemeSwitcher from './ThemeSwitcher';

const Navbar = ({ toggleSidebar }) => {
    const { user, logout } = useAuth();

    return (
        <nav className="glass-panel h-20 flex items-center justify-between px-8 sticky top-0 z-40">
            <div className="flex items-center">
                <button
                    onClick={toggleSidebar}
                    className="md:hidden mr-6 text-gray-400 hover:text-white hover:scale-110 active:scale-95 transition-all p-2 rounded-lg bg-white/5 border border-white/10"
                >
                    <Menu size={22} />
                </button>
                <div className="flex flex-col">
                    <span className="text-sm text-gray-400 font-medium">Dashboard</span>
                    <span className="text-xs text-gray-500">Welcome back, {user?.name}</span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <ThemeSwitcher />
                <div className="flex items-center gap-3 pr-6 border-r border-white/10 ml-2">
                    <div className="flex flex-col items-end hidden sm:flex">
                        <span className="text-sm font-semibold text-white">{user?.name}</span>
                        <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-bold">Premium User</span>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-600 p-[1px]">
                        <div className="w-full h-full rounded-[11px] bg-dark-900 flex items-center justify-center overflow-hidden">
                            <img src={`https://ui-avatars.com/api/?name=${user?.name}&background=transparent&color=fff`} alt="Avatar" />
                        </div>
                    </div>
                </div>

                <button
                    onClick={logout}
                    className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-xl text-red-400 hover:text-white hover:bg-red-500 transition-all duration-300 border border-red-500/20 hover:border-red-500 shadow-lg shadow-red-500/10"
                >
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
