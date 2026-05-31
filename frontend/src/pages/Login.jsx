import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Twayongeyemo 'Link'
import axios from 'axios';

export default function Login() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/auth/login', formData);
      navigate('/'); 
    } catch (err) {
      setError(err.response?.data?.message || 'Username cyangwa Password ntabwo bbyo.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900 px-4">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-xl">
        <h2 className="text-2xl font-bold text-center text-slate-800 mb-6">HR Login</h2>
        
        {error && (
          <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg text-center">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input 
              type="text" 
              required 
              value={formData.username}
              className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
              onChange={e => setFormData({...formData, username: e.target.value})} 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              required 
              value={formData.password}
              className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
              onChange={e => setFormData({...formData, password: e.target.value})} 
            />
          </div>
          
          {/* Akabuto ko kwinjira */}
          <button type="submit" className="w-full py-2.5 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition shadow-sm">
            Sign In
          </button>
        </form>

        {/* --- KAKABUTO KA CREATE ACCOUNT TWAGONGEYE HANO HASI --- */}
        <div className="mt-6 pt-4 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-600">
            Niba nta konti urafungura?{' '}
            <Link 
              to="/register" 
              className="font-semibold text-teal-600 hover:text-teal-700 hover:underline transition-colors"
            >
              Fungura konti hano (Create Account)
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}