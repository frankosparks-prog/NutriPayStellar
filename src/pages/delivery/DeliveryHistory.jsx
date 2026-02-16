import React, { useState, useEffect } from 'react';
import Card from '../../components/ui/Card';
import { Package, Clock, CheckCircle } from 'lucide-react';

const DeliveryHistory = () => {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        setHistory([
            { _id: 'del_old_1', student: { name: 'Charlie' }, location: 'Gate B', completedAt: '10:30 AM' },
            { _id: 'del_old_2', student: { name: 'Dave' }, location: 'Science Block', completedAt: '11:15 AM' },
        ]);
    }, []);

    return (
        <div className="fade-in space-y-6">
            <h1 className="text-3xl font-bold text-white tracking-tight">Delivery History</h1>
            <p className="text-gray-400">Your completed deliveries for today.</p>

            <div className="space-y-4">
                {history.map(item => (
                    <Card key={item._id} className="flex items-center justify-between p-4 bg-gray-900/40 hover:bg-gray-800/40 transition-colors">
                        <div className="flex items-center">
                             <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 mr-4">
                                <CheckCircle size={20} />
                             </div>
                             <div>
                                <h3 className="text-lg font-bold text-white">{item.student?.name}</h3>
                                <div className="flex items-center text-sm text-gray-400">
                                    <Package size={14} className="mr-1" />
                                    {item.location}
                                </div>
                             </div>
                        </div>
                        <div className="flex items-center text-gray-500 text-sm">
                            <Clock size={14} className="mr-1" />
                            {item.completedAt}
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default DeliveryHistory;
