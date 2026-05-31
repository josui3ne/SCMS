import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function AddEmployee() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    employeeNumber: '', firstName: '', lastName: '', address: '',
    position: '', telephone: '', gender: 'Male', hiredDate: '', departmentCode: ''
  });

  const fetchData = async () => {
    const [empRes, depRes] = await Promise.all([axios.get('/employees'), axios.get('/departments')]);
    setEmployees(empRes.data);
    setDepartments(depRes.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/employees', form);
      setForm({ employeeNumber: '', firstName: '', lastName: '', address: '', position: '', telephone: '', gender: 'Male', hiredDate: '', departmentCode: '' });
      fetchData();
    } catch (err) { alert('Failed to register employee'); }
  };

  const handleDelete = async (empNum) => {
    if (confirm("Delete employee file?")) {
      await axios.delete(`/employees/${empNum}`);
      fetchData();
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Register Employee</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.keys(form).map((key) => {
            if (key === 'gender') {
              return (
                <div key={key}>
                  <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">Gender</label>
                  <select className="w-full px-3 py-2 border rounded-lg outline-none" value={form[key]} onChange={e => setForm({...form, gender: e.target.value})}>
                    <option>Male</option><option>Female</option>
                  </select>
                </div>
              );
            }
            if (key === 'departmentCode') {
              return (
                <div key={key}>
                  <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">Department</label>
                  <select className="w-full px-3 py-2 border rounded-lg outline-none" required value={form[key]} onChange={e => setForm({...form, departmentCode: e.target.value})}>
                    <option value="">Select Dept</option>
                    {departments.map(d => <option key={d.departmentCode} value={d.departmentCode}>{d.departmentName}</option>)}
                  </select>
                </div>
              );
            }
            return (
              <div key={key}>
                <label className="block text-xs font-semibold uppercase text-gray-600 mb-1">{key.replace(/([A-Z])/g, ' $1')}</label>
                <input type={key === 'hiredDate' ? 'date' : 'text'} required value={form[key]} className="w-full px-3 py-2 border rounded-lg outline-none"
                  onChange={e => setForm({...form, [key]: e.target.value})} />
              </div>
            );
          })}
          <button type="submit" className="sm:col-span-2 lg:col-span-3 py-2.5 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition">
            Register Employee
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b"><h3 className="font-bold text-gray-800">Active Staff Roster</h3></div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b text-xs font-semibold uppercase text-gray-600">
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Full Name</th>
                <th className="px-6 py-3">Role</th>
                <th className="px-6 py-3">Department</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm text-gray-700">
              {employees.map(e => (
                <tr key={e.employeeNumber} className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-mono font-bold">{e.employeeNumber}</td>
                  <td className="px-6 py-3">{e.firstName} {e.lastName}</td>
                  <td className="px-6 py-3">{e.position}</td>
                  <td className="px-6 py-3">{e.departmentName || 'Unassigned'}</td>
                  <td className="px-6 py-3 text-right">
                    <button onClick={() => handleDelete(e.employeeNumber)} className="text-red-600 hover:underline">Terminate</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}