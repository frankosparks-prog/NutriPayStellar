import React from 'react';
import { MapPin, Navigation, Phone, CheckCircle } from 'lucide-react';

const DeliveryCard = ({ delivery, onComplete }) => {
  return (
    <div className="bg-gray-800/40 border border-gray-700 rounded-xl p-5 hover:border-cyan-500/30 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="text-white font-bold text-lg mb-1">{delivery.student?.name}</h4>
          <div className="text-cyan-400 text-sm font-medium">Order #{delivery.orderId?.slice(-6)}</div>
        </div>
        <div className="bg-gray-800 p-2 rounded-full">
            <Navigation className="text-cyan-400" size={20} />
        </div>
      </div>

      <div className="space-y-3 mb-6">
        <div className="flex items-start">
            <MapPin className="text-gray-500 mt-1 mr-3 flex-shrink-0" size={16} />
            <div>
                <div className="text-xs text-gray-500 uppercase tracking-wider">Destination</div>
                <div className="text-gray-200 text-sm">{delivery.location}</div>
            </div>
        </div>
        {delivery.student?.phone && (
             <div className="flex items-center">
                <Phone className="text-gray-500 mr-3 flex-shrink-0" size={16} />
                <div className="text-gray-200 text-sm">{delivery.student.phone}</div>
            </div>
        )}
      </div>

      {delivery.status !== 'delivered' ? (
        <button 
            onClick={() => onComplete(delivery._id)}
            className="w-full flex items-center justify-center bg-cyan-600 hover:bg-cyan-500 text-white py-3 rounded-lg font-bold transition-all shadow-[0_4px_20px_rgba(6,182,212,0.3)] hover:shadow-[0_4px_25px_rgba(6,182,212,0.5)]"
        >
            <CheckCircle className="mr-2" size={18} />
            Mark Delivered
        </button>
      ) : (
          <div className="w-full text-center py-2 text-green-400 bg-green-500/10 rounded-lg font-medium border border-green-500/20">
              Completed
          </div>
      )}
    </div>
  );
};

export default DeliveryCard;
