import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import Card from '../../components/ui/Card';
import { Truck, CheckCircle, MapPin } from 'lucide-react';

const DeliveryDashboard = () => {
    const [deliveries, setDeliveries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data } = await api.get('/delivery/assigned');
                setDeliveries(data);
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
            <h1 className="text-3xl font-bold text-white mb-8">Delivery Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-orange-900 to-gray-900">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400 text-sm font-medium">Assigned</h3>
                        <Truck className="text-orange-400" size={20} />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{deliveries.length}</div>
                </Card>

                <Card className="bg-gradient-to-br from-orange-900 to-gray-900">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-gray-400 text-sm font-medium">Completed Today</h3>
                        <CheckCircle className="text-green-400" size={20} />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">0</div>
                </Card>
            </div>

            <div className="mt-8">
                <Card title="Active Deliveries">
                    {deliveries.length > 0 ? (
                        <ul className="space-y-3">
                            {deliveries.map((delivery) => (
                                <li key={delivery._id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 mr-3">
                                            <MapPin size={18} />
                                        </div>
                                        <div>
                                            <div className="text-white font-medium">{delivery.vendor.name} ➔ {delivery.student.name}</div>
                                            <div className="text-xs text-gray-400">{delivery.location}</div>
                                        </div>
                                    </div>
                                    <button className="text-cyan-400 text-sm hover:underline">Complete</button>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="text-gray-400 text-center py-8">No active deliveries.</div>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default DeliveryDashboard;
