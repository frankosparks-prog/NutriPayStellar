import React from 'react';
import { useWallet } from '../../context/WalletContext';
import BalanceCard from '../../components/cards/BalanceCard';
import TransactionCard from '../../components/cards/TransactionCard';
import Card from '../../components/ui/Card';
import { Download } from 'lucide-react';

const Wallet = () => {
    const { balance, transactions } = useWallet();

    return (
        <div className="fade-in space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white tracking-tight">Business Wallet</h1>
                <button className="flex items-center text-sm text-cyan-400 hover:text-cyan-300">
                    <Download size={16} className="mr-2" />
                    Download Statement
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <BalanceCard balance={balance} label="Total Earnings" />
                    <Card title="Withdrawals" className="bg-gray-800/40">
                         <p className="text-sm text-gray-400 mb-4">Transfer your earnings to your external bank account.</p>
                         <button className="w-full py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-lg font-bold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all">
                             Withdraw Funds
                         </button>
                    </Card>
                </div>

                <Card className="lg:col-span-2 bg-gray-900/60" title="Earnings History">
                    <div className="space-y-3 mt-4">
                        {transactions.length > 0 ? (
                            transactions.map((tx) => (
                                <TransactionCard key={tx._id} transaction={tx} />
                            ))
                        ) : (
                            <div className="text-center py-12">
                                <span className="text-gray-500">No earnings recorded yet.</span>
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Wallet;
