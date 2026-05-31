import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function AddSalary() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ employeeNumber: '', grossSalary: '', totalDeduction: '', monthOfPayment: '' });

  useEffect(() => {
    axios.get('/employees').then(res => setEmployees(res.data)).catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/payroll', form);
      alert('Payroll Entry recorded!');
      setForm({ employeeNumber: '', grossSalary: '', totalDeduction: '', monthOfPayment: '' });
    } catch (err) { alert('Error allocating payroll parameters.'); }
  };

  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-sm border">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Process Employee Monthly Salary</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">Target Employee</label>
          <select required className="w-full px-3 py-2 border rounded-lg outline-none" value={form.employeeNumber} onChange={e => setForm({...form, employeeNumber: e.target.value})}>
            <option value="">Select Profile</option>
            {employees.map(e => <option key={e.employeeNumber} value={e.employeeNumber}>{e.firstName} {e.lastName} ({e.employeeNumber})</option>)}
          </select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">Gross Salary (RWF)</label>
            <input type="number" required className="w-full px-3 py-2 border rounded-lg outline-none" value={form.grossSalary} onChange={e => setForm({...form, grossSalary: e.target.value})} />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">Total Deductions (RWF)</label>
            <input type="number" required className="w-full px-3 py-2 border rounded-lg outline-none" value={form.totalDeduction} onChange={e => setForm({...form, totalDeduction: e.target.value})} />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">Month of Payment</label>
          <select required className="w-full px-3 py-2 border rounded-lg outline-none" value={form.monthOfPayment} onChange={e => setForm({...form, monthOfPayment: e.target.value})}>
            <option value="">Select Calendar Month</option>
            {months.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
        <button type="submit" className="w-full py-2.5 bg-teal-600 text-white font-semibold rounded-lg hover:bg-teal-700 transition">
          Authorize & Disburse Salary
        </button>
      </form>
    </div>
  );
}