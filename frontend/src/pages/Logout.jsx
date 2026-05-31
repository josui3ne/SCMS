import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    axios.post('/auth/logout')
      .then(() => navigate('/login'))
      .catch(() => navigate('/login'));
  }, [navigate]);

  return (
    <div className="flex items-center justify-center p-12">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600 mx-auto mb-4"></div>
        <p className="text-gray-600 font-medium">De-authenticating session frame safely...</p>
      </div>
    </div>
  );
}