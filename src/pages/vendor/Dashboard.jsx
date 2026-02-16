import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import Card from '../../components/ui/Card';
import { DollarSign, ShoppingBag, Users } from 'lucide-react';
import { useWallet } from '../../context/WalletContext';

const VendorDashboard = () => {
    const { balance } = useWallet();
    const [stats, setStats] = useState({ activePlans: 0, activeSubscriptions: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data } = await api.get('/vendor/dashboard');
                setStats(data);
            } catch (error) {
                console.error("Error fetching dashboard data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="text-white">Loading...</div>;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white mb-8">Vendor Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-emerald-900 to-gray-900">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400 text-sm font-medium">Earnings</h3>
                        <DollarSign className="text-cyan-400" size={20} />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{balance} <span className="text-sm font-normal text-gray-400">XLM</span></div>
                </Card>

                <Card className="bg-gradient-to-br from-emerald-900 to-gray-900">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400 text-sm font-medium">Active Plans</h3>
                        <ShoppingBag className="text-purple-400" size={20} />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{stats.activePlans}</div>
                </Card>

                <Card className="bg-gradient-to-br from-emerald-900 to-gray-900">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400 text-sm font-medium">Subscribers</h3>
                        <Users className="text-green-400" size={20} />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{stats.activeSubscriptions}</div>
                </Card>
            </div>
            
            <div className="mt-8">
                <Card title="Recent Orders">
                    <div className="text-gray-400 text-center py-8">Incoming orders will appear here.</div>
                </Card>
            </div>
        </div>
    );
};

export default VendorDashboard;
