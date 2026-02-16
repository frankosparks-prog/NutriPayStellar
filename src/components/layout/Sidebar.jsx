import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Home, 
  CreditCard, 
  Utensils, 
  Truck, 
  Users, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  ChevronRight,
  LayoutDashboard,
  Wallet
} from 'lucide-react';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const toggleSidebar = () => setIsOpen(!isOpen);

  const menuItems = {
    student: [
      { name: 'Dashboard', icon: Home, path: '/student/dashboard' },
      { name: 'Meal Plans', icon: Utensils, path: '/student/meal-plans' },
      { name: 'Wallet', icon: Wallet, path: '/student/wallet' },
      { name: 'Transactions', icon: CreditCard, path: '/student/transactions' },
      { name: 'Deliveries', icon: Truck, path: '/student/deliveries' },
    ],
    sponsor: [
      { name: 'Dashboard', icon: Home, path: '/sponsor/dashboard' },
      { name: 'Fund Student', icon: Wallet, path: '/sponsor/fund' },
      { name: 'Students', icon: Users, path: '/sponsor/students' },
    ],
    vendor: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/vendor/dashboard' },
      { name: 'Meal Plans', icon: Utensils, path: '/vendor/meal-plans' },
      { name: 'Orders', icon: Utensils, path: '/vendor/orders' },
      { name: 'Wallet', icon: Wallet, path: '/vendor/wallet' },
    ],
    delivery: [
      { name: 'Dashboard', icon: Home, path: '/delivery/dashboard' },
      { name: 'Assigned', icon: Truck, path: '/delivery/assigned' },
      { name: 'History', icon: LayoutDashboard, path: '/delivery/history' },
    ],
    admin: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/admin/dashboard' },
      { name: 'Approvals', icon: Settings, path: '/admin/approvals' },
      { name: 'Users', icon: Users, path: '/admin/users' },
    ]
  };

  const currentMenu = menuItems[user.role] || [];

  return (
    <div className={`h-screen bg-gray-900 border-r border-gray-800 transition-all duration-300 flex flex-col ${isOpen ? 'w-64' : 'w-20'} sticky top-0 left-0`}>
      <div className="flex items-center justify-between p-4 border-b border-gray-800 h-16">
        {isOpen && <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600">NutriPay</span>}
        <button onClick={toggleSidebar} className="text-gray-400 hover:text-white p-1 rounded-md hover:bg-gray-800 transition-colors">
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-2 px-2">
          {currentMenu.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${
                    isActive 
                      ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-400 border border-cyan-500/20' 
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <Icon size={20} className={`${isActive ? 'text-cyan-400' : 'text-gray-500 group-hover:text-white'}`} />
                  {isOpen && <span className="ml-3 font-medium">{item.name}</span>}
                  {isOpen && isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]"></div>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-800">
        <button 
          onClick={logout}
          className={`flex items-center w-full px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors ${!isOpen && 'justify-center'}`}
        >
          <LogOut size={20} />
          {isOpen && <span className="ml-3 font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
