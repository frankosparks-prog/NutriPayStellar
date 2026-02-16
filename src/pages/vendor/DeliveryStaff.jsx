import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import { User, Truck, Phone, Star } from 'lucide-react';

const DeliveryStaff = () => {
    const [staff, setStaff] = useState([
        { id: 1, name: 'John Doe', phone: '+254 712 345678', status: 'Available', deliveries: 150, rating: 4.8 },
        { id: 2, name: 'Jane Smith', phone: '+254 722 987654', status: 'On Delivery', deliveries: 98, rating: 4.9 },
    ]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="fade-in space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white tracking-tight">Delivery Team</h1>
                <Button onClick={() => setIsModalOpen(true)}>
                    <User size={20} className="mr-2" />
                    Add Driver
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {staff.map(driver => (
                    <Card key={driver.id} className="relative">
                        <div className="flex items-center mb-4">
                            <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 mr-4">
                                <User size={24} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">{driver.name}</h3>
                                <div className="flex items-center text-sm">
                                    <Star size={12} className="text-yellow-400 mr-1" />
                                    <span className="text-yellow-400 font-bold mr-1">{driver.rating}</span>
                                    <span className="text-gray-500">({driver.deliveries} deliveries)</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="space-y-2 mb-4">
                            <div className="flex items-center text-sm text-gray-300">
                                <Phone size={14} className="mr-2 text-gray-500" />
                                {driver.phone}
                            </div>
                            <div className="flex items-center text-sm text-gray-300">
                                <Truck size={14} className="mr-2 text-gray-500" />
                                <span className={driver.status === 'Available' ? 'text-green-400' : 'text-blue-400'}>
                                    {driver.status}
                                </span>
                            </div>
                        </div>

                        <div className="flex space-x-2">
                             <button className="flex-1 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-colors">
                                 View History
                             </button>
                             <button className="flex-1 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm font-medium transition-colors">
                                 Assign Order
                             </button>
                        </div>
                    </Card>
                ))}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Register New Driver">
                <form className="space-y-4">
                    <Input label="Full Name" placeholder="Driver's Name" />
                    <Input label="Phone Number" placeholder="+254..." />
                    <Input label="National ID / License" placeholder="ID Number" />
                    <div className="flex justify-end pt-4">
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)} className="mr-3">Cancel</Button>
                        <Button>Register Driver</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default DeliveryStaff;
