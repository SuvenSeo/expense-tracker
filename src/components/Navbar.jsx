import React from 'react';
import { Wallet, Plus } from 'lucide-react';
import { cn } from '../utils/cn';

const Navbar = ({ onAddTransaction }) => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/40 border-b border-white/5 px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-violet-600 to-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-500/20">
                    <Wallet className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                    ExpenseFlow
                </span>
            </div>
            <button
                onClick={onAddTransaction}
                className="group relative px-5 py-2.5 bg-white text-black font-medium rounded-xl overflow-hidden transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95"
            >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative flex items-center gap-2">
                    <Plus size={18} className="transition-transform group-hover:rotate-90" />
                    <span className="hidden sm:inline">Add Expense</span>
                </div>
            </button>
        </nav>
    );
};

export default Navbar;
