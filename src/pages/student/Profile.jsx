import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { User, Mail, Shield, Smartphone } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    // In real app, load from API
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '+254 700 000000',
        studentId: 'ST-2024-001'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSave = (e) => {
        e.preventDefault();
        // API Call to update profile
        setIsEditing(false);
    };

    return (
        <div className="fade-in space-y-6">
             <h1 className="text-3xl font-bold text-white tracking-tight">My Profile</h1>

             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                 <div className="lg:col-span-1">
                     <Card className="flex flex-col items-center text-center p-8 bg-gradient-to-b from-gray-800 to-gray-900 border-gray-700">
                         <div className="w-32 h-32 rounded-full bg-cyan-600/20 flex items-center justify-center text-cyan-400 text-5xl font-bold mb-4 border-4 border-gray-800 shadow-xl">
                             {user?.name?.charAt(0) || 'U'}
                         </div>
                         <h2 className="text-2xl font-bold text-white mb-1">{user?.name}</h2>
                         <p className="text-cyan-400 font-medium mb-4 capitalize">{user?.role}</p>
                         <div className="w-full border-t border-gray-700 my-4 pt-4 space-y-2">
                             <div className="flex justify-between text-sm">
                                 <span className="text-gray-400">Status</span>
                                 <span className="text-green-400 font-medium">Active</span>
                             </div>
                             <div className="flex justify-between text-sm">
                                 <span className="text-gray-400">Joined</span>
                                 <span className="text-white">Feb 2024</span>
                             </div>
                         </div>
                     </Card>
                 </div>

                 <div className="lg:col-span-2">
                     <Card title="Personal Information">
                         <form onSubmit={handleSave}>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                 <div className="relative">
                                     <label className="block text-gray-400 text-xs uppercase font-bold mb-2">Full Name</label>
                                     <div className="flex items-center bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3">
                                         <User size={18} className="text-gray-500 mr-3" />
                                         <input 
                                            type="text" 
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            className="bg-transparent text-white w-full focus:outline-none disabled:text-gray-500"
                                         />
                                     </div>
                                 </div>
                                 
                                 <div className="relative">
                                     <label className="block text-gray-400 text-xs uppercase font-bold mb-2">Email Address</label>
                                     <div className="flex items-center bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3">
                                         <Mail size={18} className="text-gray-500 mr-3" />
                                         <input 
                                            type="email" 
                                            name="email"
                                            value={formData.email}
                                            disabled // Email usually generic
                                            className="bg-transparent text-gray-500 w-full focus:outline-none cursor-not-allowed"
                                         />
                                     </div>
                                 </div>

                                 <div className="relative">
                                     <label className="block text-gray-400 text-xs uppercase font-bold mb-2">Phone Number</label>
                                     <div className="flex items-center bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3">
                                         <Smartphone size={18} className="text-gray-500 mr-3" />
                                         <input 
                                            type="text" 
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            disabled={!isEditing}
                                            className="bg-transparent text-white w-full focus:outline-none disabled:text-gray-500"
                                         />
                                     </div>
                                 </div>

                                 <div className="relative">
                                     <label className="block text-gray-400 text-xs uppercase font-bold mb-2">Student ID</label>
                                     <div className="flex items-center bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-3">
                                         <Shield size={18} className="text-gray-500 mr-3" />
                                         <input 
                                            type="text" 
                                            value={formData.studentId}
                                            disabled
                                            className="bg-transparent text-gray-500 w-full focus:outline-none cursor-not-allowed"
                                         />
                                     </div>
                                 </div>
                             </div>

                             <div className="mt-8 flex justify-end">
                                 {isEditing ? (
                                     <>
                                        <Button variant="secondary" onClick={() => setIsEditing(false)} className="mr-4">Cancel</Button>
                                        <Button type="submit">Save Changes</Button>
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
