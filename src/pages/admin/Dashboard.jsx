import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import Card from '../../components/ui/Card';
import { Users, ShoppingBag, ShieldCheck } from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ totalUsers: 0, totalPlans: 0, networkLiquidity: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data } = await api.get('/admin/dashboard');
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
            <h1 className="text-3xl font-bold text-white mb-8">System Overview</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-red-900 to-gray-900">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400 text-sm font-medium">Total Liquidity</h3>
                        <ShieldCheck className="text-cyan-400" size={20} />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{stats.networkLiquidity} <span className="text-sm font-normal text-gray-400">XLM</span></div>
                </Card>

                <Card className="bg-gradient-to-br from-red-900 to-gray-900">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400 text-sm font-medium">Total Users</h3>
                        <Users className="text-purple-400" size={20} />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{stats.totalUsers}</div>
                </Card>

                <Card className="bg-gradient-to-br from-red-900 to-gray-900">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400 text-sm font-medium">Total Meal Plans</h3>
                        <ShoppingBag className="text-green-400" size={20} />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{stats.totalPlans}</div>
                </Card>
            </div>
        </div>
    );
};

export default AdminDashboard;
