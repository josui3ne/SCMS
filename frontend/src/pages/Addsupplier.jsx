import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Addsupplier() {
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({ supplierCode: '', supplierName: '', telephone: '', address: '', email: '' });
  const [notification, setNotification] = useState('');

  const fetchSuppliers = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/suppliers');
      setSuppliers(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchSuppliers(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/suppliers', form);
      setNotification('Supplier record submitted to database ledger successfully.');
      setForm({ supplierCode: '', supplierName: '', telephone: '', address: '', email: '' });
      fetchSuppliers();
      setTimeout(() => setNotification(''), 4000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Supplier Processing Form</h2>
        <p className="text-xs text-slate-500">Record new corporate vendors directly into inventory ledger matrix systems.</p>
      </div>

      {notification && <div className="bg-indigo-50 text-indigo-700 text-sm p-3 rounded-lg border border-indigo-200 font-medium">{notification}</div>}

      <form onSubmit={handleSubmit} className="bg-slate-50 border border-slate-200 p-4 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-4">
        <input placeholder="Supplier Code (PK)" className="border border-slate-300 p-2 rounded bg-white outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-mono" value={form.supplierCode} onChange={e => setForm({...form, supplierCode: e.target.value})} required />
        <input placeholder="Corporate/Supplier Name" className="border border-slate-300 p-2 rounded bg-white outline-none focus:ring-2 focus:ring-indigo-500 text-sm" value={form.supplierName} onChange={e => setForm({...form, supplierName: e.target.value})} required />
        <input placeholder="Contact Telephone" className="border border-slate-300 p-2 rounded bg-white outline-none focus:ring-2 focus:ring-indigo-500 text-sm" value={form.telephone} onChange={e => setForm({...form, telephone: e.target.value})} />
        <input placeholder="Physical Address Location" className="border border-slate-300 p-2 rounded bg-white outline-none focus:ring-2 focus:ring-indigo-500 text-sm" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
        <input placeholder="Communications Email" type="email" className="border border-slate-300 p-2 rounded bg-white outline-none focus:ring-2 focus:ring-indigo-500 text-sm md:col-span-2" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold p-2.5 rounded text-sm md:col-span-2 transition shadow-sm">Save Supplier Entry</button>
      </form>

      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider">
              <th className="p-3">Code</th><th className="p-3">Name</th><th className="p-3">Telephone</th><th className="p-3">Address</th><th className="p-3">Email</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {suppliers.map(s => (
              <tr key={s.supplierCode} className="hover:bg-slate-50/80 transition">
                <td className="p-3 font-mono font-bold text-indigo-600">{s.supplierCode}</td>
                <td className="p-3 font-semibold">{s.supplierName}</td>
                <td className="p-3">{s.telephone || '-'}</td>
                <td className="p-3">{s.address || '-'}</td>
                <td className="p-3 text-slate-500">{s.email || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Addsupplier;