import React, { useEffect, useState } from 'react';
import { useWallet } from '../../context/WalletContext';
import TransactionCard from '../../components/cards/TransactionCard';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button'; // Assuming we might need filters

const Transactions = () => {
    const { transactions, refreshWallet } = useWallet();
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        refreshWallet();
    }, []);

    const filteredTransactions = transactions.filter(tx => {
        if (filter === 'all') return true;
        return tx.type === filter;
    });

    return (
        <div className="fade-in space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white tracking-tight">Transaction History</h1>
                <div className="space-x-2">
                    <button 
                        onClick={() => setFilter('all')}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${filter === 'all' ? 'bg-cyan-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
                    >
                        All
                    </button>
                    <button 
                        onClick={() => setFilter('funding')}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${filter === 'funding' ? 'bg-cyan-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
                    >
                        Incoming
                    </button>
                    <button 
                        onClick={() => setFilter('payment')}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${filter === 'payment' ? 'bg-cyan-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'}`}
                    >
                        Outgoing
                    </button>
                </div>
            </div>

            <Card>
                <div className="space-y-3">
                    {filteredTransactions.length > 0 ? (
                        filteredTransactions.map((tx) => (
                            <TransactionCard key={tx._id} transaction={tx} />
                        ))
                    ) : (
                        <div className="text-center py-12">
                            <span className="text-gray-500">No transactions found for this filter.</span>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
};

export default Transactions;
