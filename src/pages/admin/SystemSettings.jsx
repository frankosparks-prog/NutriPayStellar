import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { ToggleLeft, ToggleRight, Save } from 'lucide-react';

const SystemSettings = () => {
    const [settings, setSettings] = useState({
        allowNewRegistrations: true,
        maintenanceMode: false,
        autoApproveMealPlans: false,
        platformFeePercentage: 2.5
    });

    const toggleSetting = (key) => {
        setSettings({ ...settings, [key]: !settings[key] });
    };

    return (
        <div className="fade-in space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white tracking-tight">System Settings</h1>
                <Button>
                    <Save size={18} className="mr-2" />
                    Save Changes
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card title="General Configuration">
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-white font-medium">New User Registrations</h3>
                                <p className="text-sm text-gray-400">Allow new users to sign up to the platform</p>
                            </div>
                            <button onClick={() => toggleSetting('allowNewRegistrations')} className="text-cyan-400 transition-colors hover:text-cyan-300">
                                {settings.allowNewRegistrations ? <ToggleRight size={32} /> : <ToggleLeft size={32} className="text-gray-600" />}
                            </button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-white font-medium">Maintenance Mode</h3>
                                <p className="text-sm text-gray-400">Disable access for non-admin users</p>
                            </div>
                            <button onClick={() => toggleSetting('maintenanceMode')} className="text-cyan-400 transition-colors hover:text-cyan-300">
                                {settings.maintenanceMode ? <ToggleRight size={32} /> : <ToggleLeft size={32} className="text-gray-600" />}
                            </button>
                        </div>

                         <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-white font-medium">Auto-Approve Meal Plans</h3>
                                <p className="text-sm text-gray-400">Skip manual approval for new vendor plans</p>
                            </div>
                            <button onClick={() => toggleSetting('autoApproveMealPlans')} className="text-cyan-400 transition-colors hover:text-cyan-300">
                                {settings.autoApproveMealPlans ? <ToggleRight size={32} /> : <ToggleLeft size={32} className="text-gray-600" />}
                            </button>
                        </div>
                    </div>
                </Card>

                <Card title="Financial Settings">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-gray-400 text-sm font-bold mb-2">Platform Fee (%)</label>
                            <input 
                                type="number" 
                                value={settings.platformFeePercentage}
                                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500" 
                            />
                            <p className="text-xs text-gray-500 mt-2">Percentage deducted from each transaction as platform revenue.</p>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default SystemSettings;
