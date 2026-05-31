import React, { useState } from 'react';
import axios from 'axios';

function CreateAccount({ onNavigate }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      // Connects to Backend API (Bcrypt + MySQL)
      const response = await axios.post('http://localhost:5000/api/auth/register', { 
        username, 
        password 
      });
      
      setSuccessMessage(response.data.message || 'Account created successfully!');
      setUsername('');
      setPassword('');
      
      // Delay to allow the operator to read the success message before redirection
      setTimeout(() => {
        onNavigate();
      }, 2500);

    } catch (error) {
      setErrorMessage(
        error.response?.data?.error || 'Registration failed. Please try another username.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-sm border border-slate-200">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Create System Account</h2>
      
        </div>
        
        {/* Status Notifications */}
        {successMessage && (
          <div className="bg-emerald-50 text-emerald-700 text-xs p-3 rounded-lg border border-emerald-200 font-semibold mb-4 animate-pulse">
            {successMessage}
          </div>
        )}
        {errorMessage && (
          <div className="bg-rose-50 text-rose-600 text-xs p-3 rounded-lg border border-rose-200 font-semibold mb-4">
            {errorMessage}
          </div>
        )}
        
        <form onSubmit={handleRegisterSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
              Account Username
            </label>
            <input 
              type="text" 
              className="w-full border border-slate-300 p-2.5 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all" 
              placeholder="e.g., operator_john"
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              required 
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
              Secure Password
            </label>
            <input 
              type="password" 
              className="w-full border border-slate-300 p-2.5 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all" 
              placeholder="••••••••"
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
          </div>
          
          <button 
            type="submit" 
            disabled={isLoading}
            className={`w-full bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-md font-bold text-sm tracking-wide transition shadow-md ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isLoading ? 'Processing Registration...' : 'Create Account'}
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-slate-100 text-center">
          <button 
            type="button" 
            onClick={onNavigate} 
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 hover:underline transition"
          >
           Login 
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateAccount;