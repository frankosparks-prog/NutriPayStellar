import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import BalanceCard from '../../components/cards/BalanceCard';
import Card from '../../components/ui/Card';
import { Clock, Calendar, AlertCircle } from 'lucide-react';
import { useWallet } from '../../context/WalletContext';

const StudentDashboard = () => {
    const { balance } = useWallet();
    const [subscription, setSubscription] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data } = await api.get('/student/dashboard');
                setSubscription(data.subscription);
            } catch (error) {
                console.error("Error fetching dashboard data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="text-white flex justify-center items-center h-full">Loading Dashboard...</div>;

    return (
        <div className="space-y-6 fade-in">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-white tracking-tight">Student Dashboard</h1>
                <span className="text-sm text-gray-400">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <BalanceCard balance={balance} />

                <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-l-4 border-purple-500">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Active Plan</h3>
                        <div className="bg-purple-500/20 p-2 rounded-lg">
                             <Clock className="text-purple-400" size={20} />
                        </div>
                    </div>
                    <div className="text-2xl font-bold text-white mb-1 truncate">
                        {subscription ? subscription.plan.name : 'No Active Plan'}
                    </div>
                    <div className="text-purple-400 text-xs mt-2 font-medium">
                        {subscription ? `Ends: ${new Date(subscription.endDate).toLocaleDateString()}` : 'Subscribe to start'}
                    </div>
                </Card>

                <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-l-4 border-yellow-500">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Next Meal</h3>
                        <div className="bg-yellow-500/20 p-2 rounded-lg">
                             <Clock className="text-yellow-400" size={20} />
                        </div>
                    </div>
                    <div className="text-xl font-bold text-white mb-1">Lunch</div>
                    <div className="text-yellow-400 text-sm mt-2 font-medium">12:30 PM - 1:30 PM</div>
                </Card>

                <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-l-4 border-pink-500">
                     <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Days Remaining</h3>
                        <div className="bg-pink-500/20 p-2 rounded-lg">
                             <Calendar className="text-pink-400" size={20} />
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">12</div>
                    <div className="text-gray-400 text-sm mt-2">In current billing cycle</div>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
                <div className="lg:col-span-2">
                    <Card title="Today's Menu Overview">
                        {subscription ? (
                             <div className="p-4 bg-gray-800/30 rounded-xl border border-gray-700/50">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className="h-16 w-16 bg-gray-700 rounded-lg flex items-center justify-center">
                                            <span className="text-2xl">🥗</span>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-white">Grilled Chicken Salad</h4>
                                            <p className="text-gray-400 text-sm">Fresh greens, grilled chicken breast, balsamic vinaigrette</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="block text-cyan-400 font-bold">450 kcal</span>
                                        <span className="text-xs text-gray-500">Standard Plan</span>
                                    </div>
                                </div>
                             </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                <AlertCircle size={48} className="text-gray-600 mb-4" />
                                <h3 className="text-xl font-medium text-gray-300">No Meal Plan Selected</h3>
                                <p className="text-gray-500 mt-2 max-w-md">You haven't subscribed to a meal plan yet. Visit the Meal Plans page to get started.</p>
                            </div>
                        )}
                    </Card>
                </div>

                <div className="lg:col-span-1">
                    <Card title="Quick Actions">
                        <div className="space-y-3">
                             <button className="w-full text-left px-4 py-3 bg-gray-800/50 hover:bg-gray-800 active:bg-gray-700 rounded-lg transition-colors text-gray-300 hover:text-white flex items-center justify-between group">
                                <span>Report an Issue</span>
                                <span className="text-gray-600 group-hover:text-cyan-400">→</span>
                             </button>
                             <button className="w-full text-left px-4 py-3 bg-gray-800/50 hover:bg-gray-800 active:bg-gray-700 rounded-lg transition-colors text-gray-300 hover:text-white flex items-center justify-between group">
                                <span>Upgrade Plan</span>
                                <span className="text-gray-600 group-hover:text-cyan-400">→</span>
                             </button>
                             <button className="w-full text-left px-4 py-3 bg-gray-800/50 hover:bg-gray-800 active:bg-gray-700 rounded-lg transition-colors text-gray-300 hover:text-white flex items-center justify-between group">
                                <span>Delivery Preferences</span>
                                <span className="text-gray-600 group-hover:text-cyan-400">→</span>
                             </button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
