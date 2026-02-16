import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import BalanceCard from '../../components/cards/BalanceCard';
import Card from '../../components/ui/Card';
import { Users, TrendingUp, AlertCircle, ArrowRight } from 'lucide-react';
import { useWallet } from '../../context/WalletContext';

const SponsorDashboard = () => {
    const { balance } = useWallet();
    const [beneficiaries, setBeneficiaries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data } = await api.get('/sponsor/dashboard');
                // Ensure beneficiaries is an array
                setBeneficiaries(Array.isArray(data.beneficiaries) ? data.beneficiaries : []);
            } catch (error) {
                console.error("Error fetching dashboard data", error);
                setBeneficiaries([]); // Fallback to empty array
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="text-white flex justify-center items-center h-full">Loading Dashboard...</div>;

    return (
        <div className="fade-in space-y-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-white tracking-tight">Sponsor Dashboard</h1>
                <span className="text-sm text-gray-400">Making a difference, one meal at a time.</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <BalanceCard balance={balance} label="Funding Pool" />

                <Card className="bg-gradient-to-br from-indigo-900 to-gray-900 border-l-4 border-indigo-500">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Students Supported</h3>
                        <div className="bg-indigo-500/20 p-2 rounded-lg">
                             <Users className="text-indigo-400" size={20} />
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{beneficiaries.length}</div>
                    <div className="text-indigo-400 text-sm mt-2 font-medium">Active Beneficiaries</div>
                </Card>

                <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-l-4 border-emerald-500">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Total Impact</h3>
                        <div className="bg-emerald-500/20 p-2 rounded-lg">
                             <TrendingUp className="text-emerald-400" size={20} />
                        </div>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">High</div>
                    <div className="text-emerald-400 text-sm mt-2 font-medium">Consistent Funding</div>
                </Card>
            </div>

            <div className="mt-8">
                <Card title="Sponsored Students Overview">
                    {beneficiaries.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="text-left text-gray-500 border-b border-gray-800 text-xs uppercase tracking-wider">
                                        <th className="pb-3 font-medium">Student Name</th>
                                        <th className="pb-3 font-medium">Email</th>
                                        <th className="pb-3 font-medium">Status</th>
                                        <th className="pb-3 font-medium text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-800">
                                    {beneficiaries.map((student) => (
                                        <tr key={student._id} className="text-white group hover:bg-gray-800/30 transition-colors">
                                            <td className="py-4 flex items-center">
                                                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 mr-3 font-bold text-xs">
                                                    {student.name.charAt(0)}
                                                </div>
                                                {student.name}
                                            </td>
                                            <td className="py-4 text-gray-400">{student.email}</td>
                                            <td className="py-4">
                                                <span className="px-2 py-1 bg-green-500/10 text-green-400 rounded text-xs font-medium border border-green-500/20">
                                                    Active
                                                </span>
                                            </td>
                                            <td className="py-4 text-right">
                                                <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium flex items-center justify-end ml-auto group-hover:translate-x-1 transition-transform">
                                                    Details <ArrowRight size={14} className="ml-1" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-12 text-center text-gray-500">
                            <Users size={48} className="mb-4 opacity-50" />
                            <h3 className="text-xl font-medium text-gray-300">No Students Sponsored Yet</h3>
                            <p className="max-w-md mt-2 mb-6">Start by funding a student's wallet to see them appear here.</p>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default SponsorDashboard;
