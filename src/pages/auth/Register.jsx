import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await register(formData);
      // Redirect based on role
      if (data.role === 'student') navigate('/student/dashboard');
      else if (data.role === 'sponsor') navigate('/sponsor/dashboard');
      else if (data.role === 'vendor') navigate('/vendor/dashboard');
      else if (data.role === 'delivery') navigate('/delivery/dashboard');
      else if (data.role === 'admin') navigate('/admin/dashboard');
      else navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 bg-[url('https://images.unsplash.com/photo-1519681393784-d8e5b56524dd?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-blend-overlay">
      <div className="w-full max-w-md p-4">
        <Card title="New Identity" className="bg-gray-900/90 backdrop-blur-xl">
          <form onSubmit={handleSubmit} className="mt-4">
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-500 px-4 py-2 rounded-lg mb-6 text-sm">
                {error}
              </div>
            )}

            <Input
              label="Full Name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
            
            <Input
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="user@example.com"
              required
            />
            
            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
            />

            <div className="mb-6">
              <label className="block text-cyan-300 text-sm font-bold mb-2 tracking-wider uppercase">
                Role
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full bg-gray-900/50 text-white border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
              >
                <option value="student">Student</option>
                <option value="sponsor">Sponsor</option>
                <option value="vendor">Vendor</option>
                <option value="delivery">Delivery Staff</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <Button type="submit" className="w-full">
              Create Account
            </Button>
            
            <div className="mt-6 text-center text-gray-400 text-sm">
              Already declared?{' '}
              <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-bold">
                Initialize Session
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Register;
