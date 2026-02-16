import React from 'react';
import Card from '../../components/ui/Card';
import { Wallet } from 'lucide-react';

const Wallets = () => {
    const wallets = [
        { id: 1, owner: 'System Pool', balance: '10,000', type: 'System' },
        { id: 2, owner: 'Tasty Bites', balance: '560', type: 'Vendor' },
    ];

    return (
        <div className="fade-in space-y-6">
            <h1 className="text-3xl font-bold text-white tracking-tight">Wallet Monitoring</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {wallets.map(w => (
                     <Card key={w.id} className="flex items-center justify-between">
                         <div>
                             <h3 className="text-lg font-bold text-white">{w.owner}</h3>
                             <span className="text-xs text-gray-500 uppercase">{w.type} Account</span>
                         </div>
                         <div className="text-right">
                             <div className="text-2xl font-bold text-cyan-400">{w.balance} XLM</div>
                             <div className="text-xs text-gray-500">Available</div>
                         </div>
                     </Card>
                ))}
            </div>
        </div>
    );
};

export default Wallets;
