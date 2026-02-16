import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Modal from '../../components/ui/Modal';
import { MapPin, Clock } from 'lucide-react';

const Locations = () => {
    const [locations, setLocations] = useState([
        { id: 1, name: 'Main Campus Kitchen', address: 'Student Center, Building A', hours: '8:00 AM - 8:00 PM', status: 'Open' },
        { id: 2, name: 'Science Block Kiosk', address: 'Near Physics Lab', hours: '9:00 AM - 5:00 PM', status: 'Closed' },
    ]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="fade-in space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white tracking-tight">Outlet Locations</h1>
                <Button onClick={() => setIsModalOpen(true)}>
                    <MapPin size={20} className="mr-2" />
                    Add Location
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {locations.map(loc => (
                    <Card key={loc.id} className="flex justify-between items-center">
                        <div>
                            <div className="flex items-center mb-2">
                                <h3 className="text-xl font-bold text-white mr-3">{loc.name}</h3>
                                <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                                    loc.status === 'Open' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                                }`}>
                                    {loc.status}
                                </span>
                            </div>
                            <div className="space-y-1">
                                <div className="flex items-center text-sm text-gray-400">
                                    <MapPin size={14} className="mr-2" />
                                    {loc.address}
                                </div>
                                <div className="flex items-center text-sm text-gray-400">
                                    <Clock size={14} className="mr-2" />
                                    {loc.hours}
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col space-y-2">
                             <button className="text-cyan-400 hover:text-white text-sm font-medium">Edit</button>
                             <button className="text-red-400 hover:text-white text-sm font-medium">Remove</button>
                        </div>
                    </Card>
                ))}
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Location">
                <form className="space-y-4">
                    <Input label="Location Name" placeholder="e.g. West Wing Cafeteria" />
                    <Input label="Address/Landmark" placeholder="e.g. Next to Library" />
                    <Input label="Operating Hours" placeholder="e.g. 8 AM - 6 PM" />
                    <div className="flex justify-end pt-4">
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)} className="mr-3">Cancel</Button>
                        <Button>Save Location</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Locations;
