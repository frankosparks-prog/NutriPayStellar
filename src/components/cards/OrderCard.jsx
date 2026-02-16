import React from 'react';
import Card from '../ui/Card';
import { Clock, MapPin, User, Package } from 'lucide-react';

const OrderCard = ({ order, onStatusChange }) => {
  const statusColors = {
    pending: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
    preparing: 'bg-blue-500/20 text-blue-500 border-blue-500/30',
    ready: 'bg-purple-500/20 text-purple-500 border-purple-500/30',
    delivered: 'bg-green-500/20 text-green-500 border-green-500/30',
    cancelled: 'bg-red-500/20 text-red-500 border-red-500/30',
  };

  return (
    <div className="bg-gray-900/60 border border-gray-800 rounded-xl p-4 hover:bg-gray-800/60 transition-colors">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center">
            <div className="bg-gray-800 p-2 rounded-lg mr-3">
                <Package className="text-cyan-400" size={20} />
            </div>
            <div>
                <h4 className="text-white font-bold text-lg">Order #{order._id.slice(-6)}</h4>
                <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium border ${statusColors[order.status] || 'text-gray-400'}`}>
                    {order.status.toUpperCase()}
                </span>
            </div>
        </div>
        <div className="text-right">
            <div className="text-white font-bold">{order.amount} XLM</div>
            <div className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleTimeString()}</div>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-300">
          <User size={14} className="mr-2 text-gray-500" />
          {order.student?.name || 'Unknown Student'}
        </div>
        <div className="flex items-center text-sm text-gray-300">
           <MapPin size={14} className="mr-2 text-gray-500" />
           {order.deliveryLocation || 'Main Campus Hall'}
        </div>
      </div>
        
      {onStatusChange && (
        <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-gray-800">
            {order.status === 'pending' && (
                <>
                    <button onClick={() => onStatusChange(order._id, 'preparing')} className="bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 py-2 rounded-lg text-sm font-medium transition-colors">Accept</button>
                    <button onClick={() => onStatusChange(order._id, 'cancelled')} className="bg-red-600/20 text-red-400 hover:bg-red-600/30 py-2 rounded-lg text-sm font-medium transition-colors">Reject</button>
                </>
            )}
             {order.status === 'preparing' && (
                <button onClick={() => onStatusChange(order._id, 'ready')} className="col-span-2 bg-purple-600/20 text-purple-400 hover:bg-purple-600/30 py-2 rounded-lg text-sm font-medium transition-colors">Mark Ready</button>
            )}
        </div>
      )}
    </div>
  );
};

export default OrderCard;
