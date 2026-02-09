import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
    const handleAddTransaction = () => {
        // Placeholder for now
        console.log("Open Add Modal");
        const event = new CustomEvent('openAddTransactionModal');
        window.dispatchEvent(event);
    };

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-gray-100 font-sans selection:bg-indigo-500/30 overflow-x-hidden">
            {/* Ambient Background */}
            <div className="fixed inset-0 z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/20 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '8s' }} />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-violet-900/20 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '10s', animationDelay: '1s' }} />
                <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-blue-900/10 rounded-full blur-[120px]" />
            </div>

            <Navbar onAddTransaction={handleAddTransaction} />

            <main className="relative z-10 container mx-auto px-4 pt-28 pb-12 max-w-6xl">
                {children}
            </main>
        </div>
    );
};

export default Layout;
