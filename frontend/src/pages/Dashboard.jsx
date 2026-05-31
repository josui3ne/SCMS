import React from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to PayMaster EPMS</h1>
      <p className="text-gray-600 mb-8">Rubavu District Hub Payroll Processing Workspace Engine.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link to="/add-employee" className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-bold text-slate-800 mb-2">Manage Employees</h3>
          <p className="text-sm text-gray-500">Register corporate operators, trace assignment statuses, and edit profiles.</p>
        </Link>
        <Link to="/add-salary" className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-bold text-slate-800 mb-2">Process Payroll</h3>
          <p className="text-sm text-gray-500">Inject raw gross configurations and tracking offsets directly per employee.</p>
        </Link>
        <Link to="/report" className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-bold text-slate-800 mb-2">Generate Reports</h3>
          <p className="text-sm text-gray-500">Extract processed monthly ledger balances cleanly for printing or audit review.</p>
        </Link>
      </div>
    </div>
  );
}