import React from 'react';
import Card from '../../components/ui/Card';
import { User, Activity } from 'lucide-react';

const StudentDetails = () => {
    // Placeholder for detailed view of a specific student
    return (
        <div className="fade-in space-y-6">
            <h1 className="text-3xl font-bold text-white tracking-tight">Student Details</h1>
            <Card className="flex flex-col items-center justify-center py-12 text-gray-500">
                <User size={48} className="mb-4 opacity-50" />
                <p>Select a student from the Dashboard to view details here.</p>
            </Card>
        </div>
    );
};

export default StudentDetails;
