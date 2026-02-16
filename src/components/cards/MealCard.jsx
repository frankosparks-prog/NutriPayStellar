import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Check, Clock, Info } from 'lucide-react';

const MealCard = ({ plan, onSubscribe }) => {
  return (
    <Card className="flex flex-col h-full hover:border-cyan-500/50 transition-all duration-300 hover:shadow-cyan-500/20 hover:-translate-y-1">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          {plan.name}
        </h2>
        <p className="text-gray-400 mt-2 text-sm">{plan.description}</p>
      </div>
      
      <div className="mb-6 pb-6 border-b border-gray-700">
        <div className="flex items-baseline">
          <span className="text-4xl font-bold text-white">{plan.price}</span>
          <span className="ml-2 text-lg text-gray-400 font-normal">XLM / day</span>
        </div>
      </div>

      <ul className="mb-8 space-y-3 flex-1">
        {plan.features && plan.features.map((feature, idx) => (
          <li key={idx} className="flex items-center text-gray-300 text-sm">
            <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 mr-3 flex-shrink-0">
              <Check size={12} />
            </div>
            {feature}
          </li>
        ))}
         {!plan.features && (
             <li className="flex items-center text-gray-300 text-sm">
                <div className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 mr-3 flex-shrink-0">
                    <Info size={12} />
                </div>
                Includes standard delivery
             </li>
         )}
      </ul>

      <Button onClick={() => onSubscribe(plan._id)} className="w-full">
        Subscribe Now
      </Button>
    </Card>
  );
};

export default MealCard;
