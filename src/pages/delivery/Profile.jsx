import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { User, Truck, Phone, Bike } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: user?.name || 'Driver John',
        email: user?.email || '',
        phone: '+254 712 345678',
        vehicle: 'Motorbike (KDA 123X)'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="fade-in space-y-6">
             <h1 className="text-3xl font-bold text-white tracking-tight">Driver Profile</h1>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                 <div className="lg:col-span-1">
                     <Card className="flex flex-col items-center text-center p-8 bg-gradient-to-b from-gray-800 to-gray-900 border-gray-700">
                         <div className="w-32 h-32 rounded-full bg-green-600/20 flex items-center justify-center text-green-400 text-5xl font-bold mb-4 border-4 border-gray-800 shadow-xl">
                             <Bike size={48} />
                         </div>
                         <h2 className="text-2xl font-bold text-white mb-1">{user?.name}</h2>
                         <p className="text-green-400 font-medium mb-4 capitalize">Fast Delivery</p>
                         <div className="w-full border-t border-gray-700 my-4 pt-4 flex justify-between">
                            <div className="text-center w-1/2 border-r border-gray-700">
                                <span className="block text-xl font-bold text-white">4.9</span>
                                <span className="text-xs text-gray-500">Rating</span>
                            </div>
                            <div className="text-center w-1/2">
                                <span className="block text-xl font-bold text-white">450</span>
                                <span className="text-xs text-gray-500">Deliveries</span>
                            </div>
                         </div>
                     </Card>
                 </div>

                 <div className="lg:col-span-2">
                     <Card title="Driver Details">
                         <form>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                 <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} disabled={!isEditing} icon={User} />
                                 <Input label="Email Address" value={formData.email} disabled={true} icon={User} />
                                 <Input label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} disabled={!isEditing} icon={Phone} />
                                 <Input label="Vehicle Details" name="vehicle" value={formData.vehicle} onChange={handleChange} disabled={!isEditing} icon={Truck} />
                             </div>

                             <div className="mt-8 flex justify-end">
                                 {isEditing ? (
                                     <>
                                        <Button variant="secondary" onClick={() => setIsEditing(false)} className="mr-4" type="button">Cancel</Button>
                                        <Button type="button" onClick={() => setIsEditing(false)}>Save Changes</Button>
                                     </>
                                 ) : (
                                     <Button type="button" onClick={() => setIsEditing(true)}>Edit Profile</Button>
                                 )}
                             </div>
                         </form>
                     </Card>
                 </div>
             </div>
        </div>
    );
};

export default Profile;
