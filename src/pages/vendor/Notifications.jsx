import React from 'react';
import Card from '../../components/ui/Card';
import { Bell, ShoppingBag, AlertCircle } from 'lucide-react';

const Notifications = () => {
    const notifications = [
        { id: 1, type: 'order', title: 'New Bulk Order', message: 'You received a new bulk subscription for 50 students.', time: '10 mins ago' },
        { id: 2, type: 'alert', title: 'Low Stock Alert', message: 'Inventory for "Chicken" is running low.', time: '2 hours ago' },
        { id: 3, type: 'order', title: 'Order Cancelled', message: 'Order #12345 was cancelled by the student.', time: '1 day ago' },
    ];

    return (
        <div className="fade-in space-y-6">
            <h1 className="text-3xl font-bold text-white tracking-tight">Notifications</h1>
            
            <div className="space-y-4">
                {notifications.map((notif) => (
                    <Card key={notif.id} className="bg-gray-900/40 relative overflow-hidden flex items-start p-4 hover:bg-gray-800/40 transition-colors">
                        <div className={`mt-1 mr-4 p-2 rounded-full flex-shrink-0 ${
                            notif.type === 'order' ? 'bg-cyan-500/10 text-cyan-400' : 'bg-red-500/10 text-red-400'
                        }`}>
                            {notif.type === 'order' ? <ShoppingBag size={20} /> : <AlertCircle size={20} />}
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <h3 className="text-lg font-medium text-white">{notif.title}</h3>
                                <span className="text-xs text-gray-500">{notif.time}</span>
                            </div>
                            <p className="text-gray-400 mt-1 text-sm">{notif.message}</p>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Notifications;
