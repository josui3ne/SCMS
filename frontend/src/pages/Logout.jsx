import React, { useEffect } from 'react';
import axios from 'axios';

function Logout({ onLogoutSuccess }) {
  useEffect(() => {
    const processSessionTermination = async () => {
      try {
        await axios.post('http://localhost:5000/api/logout');
      } catch (err) {
        console.error("Session token missing or expired early.", err);
      } finally {
        onLogoutSuccess();
      }
    };
    processSessionTermination();
  }, [onLogoutSuccess]);

  return (
    <div className="flex flex-col items-center justify-center py-12 space-y-3">
      <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-sm text-slate-500 font-bold tracking-wide animate-pulse">Safely terminating active server encryption cookie strings...</p>
    </div>
  );
}

export default Logout;