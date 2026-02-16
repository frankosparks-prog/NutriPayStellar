import React, { useState } from 'react';
import walletService from '../../services/walletService';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Toast from '../../components/ui/Toast';
import { Search, DollarSign } from 'lucide-react';

const FundStudent = () => {
    const [studentId, setStudentId] = useState('');
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState(null);

    const handleFund = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await walletService.fundStudent(studentId, amount);
            setToast({ type: 'success', message: `Successfully funded ${amount} XLM!` });
            setStudentId('');
            setAmount('');
        } catch (error) {
            console.error(error);
            setToast({ type: 'error', message: 'Funding failed. Check student ID and balance.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fade-in space-y-6">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            
            <h1 className="text-3xl font-bold text-white tracking-tight">Fund a Student</h1>
            <p className="text-gray-400">Directly transfer XLM to a student's wallet for meal purchases.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card title="Transfer Funds">
                    <form onSubmit={handleFund}>
                        <div className="mb-6">
                            <label className="block text-cyan-300 text-sm font-bold mb-2 tracking-wider uppercase">
                                Student Details
                            </label>
                            <div className="relative">
                                <Search className="absolute left-3 top-3 text-gray-500" size={20} />
                                <input
                                    type="text"
                                    value={studentId}
                                    onChange={(e) => setStudentId(e.target.value)}
                                    placeholder="Enter Student ID (e.g., 65c...)"
                                    className="w-full bg-gray-900/50 text-white border border-gray-700 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
                                    required
                                />
                            </div>
                            <p className="text-xs text-gray-500 mt-2">Enter the unique system ID of the student.</p>
                        </div>

                        <Input
                            label="Amount (XLM)"
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="e.g. 50"
                            required
                            min="1"
                        />

                        <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg mb-6">
                            <div className="flex items-start">
                                <DollarSign className="text-blue-400 mt-0.5 mr-2" size={16} />
                                <p className="text-sm text-blue-300">
                                    Funds are transferred immediately via the Stellar network. This action is irreversible.
                                </p>
                            </div>
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? 'Processing Transfer...' : 'Confirm Transfer'}
                        </Button>
                    </form>
                </Card>

                <div className="space-y-6">
                    <Card title="Quick Guidelines">
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li className="flex items-start">
                                <span className="bg-gray-700 rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3 mt-0.5">1</span>
                                Verify the Student ID carefully before sending.
                            </li>
                            <li className="flex items-start">
                                <span className="bg-gray-700 rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3 mt-0.5">2</span>
                                Typical weekly allowance is between 50-100 XLM.
                            </li>
                            <li className="flex items-start">
                                <span className="bg-gray-700 rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3 mt-0.5">3</span>
                                You can view transfer history in the Transactions tab.
                            </li>
                        </ul>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default FundStudent;
