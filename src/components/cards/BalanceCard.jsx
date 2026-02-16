import React from 'react';
import Card from '../ui/Card';
import { DollarSign, Wallet } from 'lucide-react';

const BalanceCard = ({ balance, currency = 'XLM', label = 'Available Balance' }) => {
  return (
    <Card className="bg-gradient-to-br from-cyan-900/50 to-blue-900/50 border-cyan-500/30">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-300 text-sm font-medium uppercase tracking-wider">{label}</h3>
        <div className="bg-cyan-500/20 p-2 rounded-lg">
          <Wallet className="text-cyan-400" size={20} />
        </div>
      </div>
      <div className="flex items-baseline">
        <span className="text-4xl font-bold text-white">{balance}</span>
        <span className="ml-2 text-lg text-gray-400">{currency}</span>
      </div>
       <div className="mt-4 text-xs text-cyan-300 flex items-center">
        <DollarSign size={12} className="mr-1" />
        <span>Stellar Testnet Secured</span>
      </div>
    </Card>
  );
};

export default BalanceCard;
