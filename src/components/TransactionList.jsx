import React, { useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { Trash2, TrendingUp, TrendingDown } from 'lucide-react';

export const TransactionList = () => {
    const { transactions, deleteTransaction } = useContext(TransactionContext);

    if (transactions.length === 0) {
        return (
            <div className="text-center py-12 text-gray-500">
                <p>No transactions yet.</p>
            </div>
        );
    }

    return (
        <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-300 mb-4 border-b border-white/10 pb-2">History</h3>
            <ul className="space-y-3">
                {transactions.map(transaction => {
                    const isExpense = transaction.amount < 0;
                    return (
                        <li
                            key={transaction.id}
                            className="bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl p-4 flex justify-between items-center transition-all group"
                        >
                            <div className="flex items-center gap-4">
                                <div className={`p-2 rounded-full ${isExpense ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'}`}>
                                    {isExpense ? <TrendingDown size={20} /> : <TrendingUp size={20} />}
                                </div>
                                <div>
                                    <p className="font-medium text-white">{transaction.text}</p>
                                    <p className="text-xs text-gray-500">{new Date(transaction.date).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className={`font-semibold ${isExpense ? 'text-red-400' : 'text-green-400'}`}>
                                    {isExpense ? '-' : '+'}${Math.abs(transaction.amount).toFixed(2)}
                                </span>
                                <button
                                    onClick={() => deleteTransaction(transaction.id)}
                                    className="text-gray-600 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </li>
                    )
                })}
            </ul>
        </div>
    );
}
