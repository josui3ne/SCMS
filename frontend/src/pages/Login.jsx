import React, { useState } from 'react';
import axios from 'axios';

function Login({ onLoginSuccess, onNavigateToRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');

    try {
      
      const response = await axios.post('http://localhost:5000/api/login', { 
        username, 
        password 
      });
      
      
      onLoginSuccess(response.data.user);

    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || 'Access Denied. Check your username and password.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-sm border border-slate-200">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Login Page</h2>
  
        </div>
        
        {errorMessage && (
          <div className="bg-rose-50 text-rose-600 text-xs p-3 rounded-lg border border-rose-200 font-semibold mb-4">
            {errorMessage}
          </div>
        )}
        
        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
              Username
            </label>
            <input 
              type="text" 
              className="w-full border border-slate-300 p-2.5 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all" 
              placeholder="Enter your username"
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              required 
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">
              Password
            </label>
            <input 
              type="password" 
              className="w-full border border-slate-300 p-2.5 rounded-md focus:ring-2 focus:ring-indigo-500 outline-none text-sm transition-all" 
              placeholder="Enter your password"
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
          </div>
          
          <button 
            type="submit" 
            disabled={isLoading}
            className={`w-full bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-md font-bold text-sm tracking-wide transition shadow-md ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isLoading ? 'Verifying Credentials...' : ' Login'}
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-500">
            Need an account?{' '}
            <button 
              type="button" 
              onClick={onNavigateToRegister} 
              className="font-bold text-indigo-600 hover:text-indigo-800 hover:underline transition"
            >
              Create Account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;