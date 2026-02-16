import React from 'react';
import Card from '../../components/ui/Card';
import { Bell, UserPlus, FileText } from 'lucide-react';

const Notifications = () => {
    const notifications = [
        { id: 1, type: 'success', title: 'Funding Successful', message: 'You successfully funded 100 XLM to John Doe.', time: '2 hours ago' },
        { id: 2, type: 'info', title: 'New Student Linked', message: 'Jane Smith has been linked to your sponsorship account.', time: '1 day ago' },
        { id: 3, type: 'info', title: 'Monthly Report Ready', message: 'Your sponsorship impact report for January is ready to view.', time: '3 days ago' },
    ];

    return (
        <div className="fade-in space-y-6">
            <h1 className="text-3xl font-bold text-white tracking-tight">Notifications</h1>
            
            <div className="space-y-4">
                {notifications.map((notif) => (
                    <Card key={notif.id} className="bg-gray-900/40 relative overflow-hidden flex items-start p-4 hover:bg-gray-800/40 transition-colors">
                        <div className={`mt-1 mr-4 p-2 rounded-full flex-shrink-0 ${
                            notif.type === 'success' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'
                        }`}>
                            {notif.type === 'success' ? <UserPlus size={20} /> : <FileText size={20} />}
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
