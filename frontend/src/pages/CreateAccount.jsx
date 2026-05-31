import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function CreateAccount() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate(); // Ikoreshwa mu guhindura paji

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1. Yohereza amakuru kuri Server
      await axios.post('/auth/register', formData);
      
      // 2. Iyo bikunze, ihita imujyana kuri Login page ako kanya
      navigate('/login'); 
    } catch (err) {
      setError(err.response?.data?.message || 'Gufungura konti ntibyakunze.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900 px-4">
      <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-xl">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Create HR Account</h2>
        {error && <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input type="text" required className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
              onChange={e => setFormData({...formData, username: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" required className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
              onChange={e => setFormData({...formData, password: e.target.value})} />
          </div>
          <button type="submit" className="w-full py-2.5 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition">
            Register & Go to Login
          </button>
        </form>
      </div>
    </div>
  );
}