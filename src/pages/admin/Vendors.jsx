import React from 'react';
import Card from '../../components/ui/Card';
import { Store, Star, MapPin } from 'lucide-react';

const Vendors = () => {
    const vendors = [
        { id: 1, name: 'Tasty Bites', location: 'Student Center', rating: 4.8, status: 'Active' },
        { id: 2, name: 'Healthy Greens', location: 'Science Block', rating: 4.5, status: 'Active' },
        { id: 3, name: 'Campus Coffee', location: 'Library', rating: 4.9, status: 'Under Review' },
    ];

    return (
        <div className="fade-in space-y-6">
            <h1 className="text-3xl font-bold text-white tracking-tight">Registered Vendors</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vendors.map(vendor => (
                    <Card key={vendor.id} className="relative">
                         <div className={`absolute top-4 right-4 px-2 py-1 rounded text-xs font-bold ${
                             vendor.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                         }`}>
                             {vendor.status}
                         </div>

                         <div className="flex items-center mb-4">
                             <div className="h-12 w-12 rounded-xl bg-orange-500/20 flex items-center justify-center text-orange-400 mr-4">
                                 <Store size={24} />
                             </div>
                             <div>
                                 <h3 className="text-lg font-bold text-white">{vendor.name}</h3>
                                 <div className="flex items-center text-sm text-yellow-400">
                                     <Star size={12} className="mr-1 fill-current" />
                                     {vendor.rating}
                                 </div>
                             </div>
                         </div>

                         <div className="flex items-center text-sm text-gray-400 mb-4">
                             <MapPin size={14} className="mr-2" />
                             {vendor.location}
                         </div>

                         <div className="border-t border-gray-700 pt-4 flex space-x-2">
                             <button className="flex-1 py-2 text-sm font-medium text-cyan-400 hover:bg-gray-800 rounded-lg transition-colors">
                                 View Menu
                             </button>
                             <button className="flex-1 py-2 text-sm font-medium text-gray-400 hover:bg-gray-800 rounded-lg transition-colors">
                                 Details
                             </button>
                         </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Vendors;
