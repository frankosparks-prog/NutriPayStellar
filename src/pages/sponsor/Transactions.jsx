import React from 'react';
import TransactionCard from '../../components/cards/TransactionCard';
import Card from '../../components/ui/Card';
import { useWallet } from '../../context/WalletContext';

const Transactions = () => {
    const { transactions } = useWallet();

    return (
        <div className="fade-in space-y-6">
            <h1 className="text-3xl font-bold text-white tracking-tight">Funding History</h1>
            <p className="text-gray-400">Track all your student funding transactions.</p>
            
            <Card>
                <div className="space-y-3">
                    {transactions && transactions.length > 0 ? (
                        transactions.map((tx) => (
                            <TransactionCard key={tx._id} transaction={tx} />
                        ))
                    ) : (
                        <div className="text-center py-12">
                            <span className="text-gray-500">No transactions recorded yet.</span>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
};

export default Transactions;
