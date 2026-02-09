import React, { useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308'];

export const Dashboard = () => {
    const { transactions } = useContext(TransactionContext);

    const amounts = transactions.map(transaction => transaction.amount);
    const total = amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => acc + item, 0)
        .toFixed(2);
    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => acc + item, 0) *
        -1
    ).toFixed(2);

    // Data for Pie Chart (Expenses by Category)
    const expenseTransactions = transactions.filter(t => t.amount < 0);
    const categoryData = Object.values(expenseTransactions.reduce((acc, curr) => {
        if (!acc[curr.category]) {
            acc[curr.category] = { name: curr.category, value: 0 };
        }
        acc[curr.category].value += Math.abs(curr.amount);
        return acc;
    }, {}));

    // Mock data for Area Chart if no data, or use actual data over time
    const data = transactions.length > 0 ? transactions.map(t => ({
        name: new Date(t.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        amount: t.amount
    })).reverse() : [
        { name: 'Start', amount: 0 },
    ];

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-gray-900 border border-white/10 p-3 rounded-lg shadow-xl">
                    <p className="text-gray-300 mb-1">{label}</p>
                    <p className="text-white font-bold">
                        ${payload[0].value.toFixed(2)}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 mt-5">
            {/* Balance Card */}
            <div className="col-span-1 md:col-span-3 lg:col-span-1 bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-white/5 rounded-2xl p-6 backdrop-blur-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Wallet size={100} className="text-white" />
                </div>
                <h2 className="text-gray-400 text-sm font-medium mb-1">Total Balance</h2>
                <h1 className="text-4xl font-bold text-white mb-4">${total}</h1>
                <div className="flex gap-4">
                    <div className="flex items-center gap-2 bg-green-500/10 px-3 py-1.5 rounded-lg border border-green-500/20">
                        <div className="bg-green-500 rounded-full p-1">
                            <ArrowUpRight size={12} className="text-black" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400">Income</p>
                            <p className="text-sm font-bold text-green-400">+${income}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 bg-red-500/10 px-3 py-1.5 rounded-lg border border-red-500/20">
                        <div className="bg-red-500 rounded-full p-1">
                            <ArrowDownRight size={12} className="text-black" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400">Expense</p>
                            <p className="text-sm font-bold text-red-400">-${expense}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Expense Breakdown Chart */}
            <div className="col-span-1 md:col-span-3 lg:col-span-2 bg-[#121212] border border-white/5 rounded-2xl p-6 relative">
                <h3 className="text-gray-300 font-semibold mb-4">Expense Analysis</h3>
                <div className="h-48 w-full flex items-center justify-center">
                    {categoryData.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="text-gray-500 text-sm">Add expenses to see breakdown</div>
                    )}
                </div>
            </div>
        </div>
    );
};
