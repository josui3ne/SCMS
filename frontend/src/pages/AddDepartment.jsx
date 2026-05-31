import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function AddDepartment() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ departmentCode: '', departmentName: '' });

  const fetchDepartments = async () => {
    try {
      const res = await axios.get('/departments');
      setDepartments(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchDepartments(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/departments', form);
      setForm({ departmentCode: '', departmentName: '' });
      fetchDepartments();
    } catch (err) { alert("Action Failed: Code mapping collision"); }
  };

  const handleDelete = async (code) => {
    if(confirm("Confirm removal?")) {
      await axios.delete(`/departments/${code}`);
      fetchDepartments();
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Create Corporate Department</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">Code</label>
            <input type="text" value={form.departmentCode} required className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
              onChange={e => setForm({...form, departmentCode: e.target.value})} />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1">Name</label>
            <input type="text" value={form.departmentName} required className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
              onChange={e => setForm({...form, departmentName: e.target.value})} />
          </div>
          <button type="submit" className="sm:col-span-2 w-full sm:w-auto px-6 py-2 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700 transition">
            Save Department
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <div className="px-6 py-4 border-b"><h3 className="font-bold text-gray-800">Departments Directory</h3></div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b text-xs font-semibold uppercase tracking-wider text-gray-600">
                <th className="px-6 py-3">Code</th>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm text-gray-700">
              {departments.map(d => (
                <tr key={d.departmentCode} className="hover:bg-gray-50">
                  <td className="px-6 py-3 font-mono font-bold text-slate-800">{d.departmentCode}</td>
                  <td className="px-6 py-3">{d.departmentName}</td>
                  <td className="px-6 py-3 text-right">
                    <button onClick={() => handleDelete(d.departmentCode)} className="text-red-600 hover:underline">Delete</button>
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