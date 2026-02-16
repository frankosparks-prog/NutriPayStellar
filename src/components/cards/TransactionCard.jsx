import React from 'react';
import { ArrowUpRight, ArrowDownLeft, Clock } from 'lucide-react';

const TransactionCard = ({ transaction }) => {
  const isFunding = transaction.type === 'funding';
  
  return (
    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-colors border border-transparent hover:border-gray-700">
      <div className="flex items-center">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
          isFunding ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
        }`}>
          {isFunding ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
        </div>
        <div>
          <div className="text-white font-medium">{transaction.description || (isFunding ? 'Wallet Funding' : 'Payment')}</div>
          <div className="text-xs text-gray-400 flex items-center mt-1">
            <Clock size={12} className="mr-1" />
            {new Date(transaction.createdAt).toLocaleDateString()} • {new Date(transaction.createdAt).toLocaleTimeString()}
          </div>
        </div>
      </div>
      <div className={`text-lg font-bold ${isFunding ? 'text-green-400' : 'text-white'}`}>
        {isFunding ? '+' : '-'}{transaction.amount} XLM
      </div>
    </div>
  );
};

export default TransactionCard;
