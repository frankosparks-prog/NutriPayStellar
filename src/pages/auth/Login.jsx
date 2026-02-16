import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.type]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(formData.email, formData.password);
      // Redirect based on role
      if (data.role === 'student') navigate('/student/dashboard');
      else if (data.role === 'sponsor') navigate('/sponsor/dashboard');
      else if (data.role === 'vendor') navigate('/vendor/dashboard');
      else if (data.role === 'delivery') navigate('/delivery/dashboard');
      else if (data.role === 'admin') navigate('/admin/dashboard');
      else navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-blend-overlay">
      <div className="w-full max-w-md p-4">
        <Card title="NutriPay Access" className="bg-gray-900/90 backdrop-blur-xl">
          <form onSubmit={handleSubmit} className="mt-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-2 rounded-lg mb-6 text-sm">
                {error}
              </div>
            )}
            
            <Input
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="user@example.com"
              required
            />
            
            <Input
              label="Password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="••••••••"
              required
            />

            <Button type="submit" className="w-full mt-2">
              Iniate Session
            </Button>
            
            <div className="mt-6 text-center text-gray-400 text-sm">
              New to the system?{' '}
              <Link to="/register" className="text-cyan-400 hover:text-cyan-300 font-bold">
                Create Identity
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Login;
