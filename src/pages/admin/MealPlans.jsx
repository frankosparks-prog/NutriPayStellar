import React from 'react';
import Card from '../../components/ui/Card';
import { Utensils } from 'lucide-react';

const MealPlans = () => {
    // Just reuse or verify meal plans from all vendors
    const allPlans = [
        { id: 1, vendor: 'Tasty Bites', name: 'Basic Lunch', price: 5, subscribers: 120 },
        { id: 2, vendor: 'Healthy Greens', name: 'Vegan Feast', price: 7, subscribers: 45 },
    ];

    return (
        <div className="fade-in space-y-6">
            <h1 className="text-3xl font-bold text-white tracking-tight">Meal Plans Overview</h1>

            <div className="grid grid-cols-1 gap-4">
                {allPlans.map(plan => (
                    <Card key={plan.id} className="flex items-center justify-between p-4 flex-wrap gap-4">
                         <div className="flex items-center min-w-[200px]">
                             <div className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 mr-4">
                                 <Utensils size={20} />
                             </div>
                             <div>
                                 <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                                 <p className="text-sm text-cyan-400">{plan.vendor}</p>
                             </div>
                         </div>
                         
                         <div className="flex items-center gap-8">
                             <div className="text-center">
                                 <span className="block text-xs text-gray-500 uppercase">Price</span>
                                 <span className="block text-white font-bold">{plan.price} XLM</span>
                             </div>
                             <div className="text-center">
                                 <span className="block text-xs text-gray-500 uppercase">Subscribers</span>
                                 <span className="block text-white font-bold">{plan.subscribers}</span>
                             </div>
                         </div>

                         <button className="px-4 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-white text-sm transition-colors">
                             View Analytics
                         </button>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default MealPlans;
