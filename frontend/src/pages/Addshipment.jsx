import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Addshipment() {
  const [shipments, setShipments] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ shipmentNumber: '', shipmentDate: '', shipmentStatus: 'Pending', destination: '', supplierCode: '' });

  const syncState = async () => {
    try {
      const ships = await axios.get('http://localhost:5000/api/shipments');
      const sups = await axios.get('http://localhost:5000/api/suppliers');
      setShipments(ships.data);
      setSuppliers(sups.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { syncState(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/shipments/${editingId}`, form);
        setEditingId(null);
      } else {
        await axios.post('http://localhost:5000/api/shipments', form);
      }
      setForm({ shipmentNumber: '', shipmentDate: '', shipmentStatus: 'Pending', destination: '', supplierCode: '' });
      syncState();
    } catch (err) { console.error(err); }
  };

  const handleEdit = (shipment) => {
    setEditingId(shipment.shipmentNumber);
    setForm({
      shipmentNumber: shipment.shipmentNumber,
      shipmentDate: shipment.shipmentDate.substring(0, 10),
      shipmentStatus: shipment.shipmentStatus,
      destination: shipment.destination,
      supplierCode: shipment.supplierCode || ''
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Purge shipment tracking metrics record permanently?")) {
      await axios.delete(`http://localhost:5000/api/shipments/${id}`);
      syncState();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">{editingId ? 'Modify Transit Route Instance' : 'Open Transit Shipment Manifest'}</h2>
        <p className="text-xs text-slate-500">Track outward processing shipments, destinations, and assignment metadata chains.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-slate-50 border border-slate-200 p-4 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-4">
        <input placeholder="Shipment Number (PK)" className="border border-slate-300 p-2 rounded bg-white text-sm font-mono focus:ring-2 focus:ring-indigo-500 outline-none" value={form.shipmentNumber} onChange={e => setForm({...form, shipmentNumber: e.target.value})} disabled={!!editingId} required />
        <input type="date" className="border border-slate-300 p-2 rounded bg-white text-sm text-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none" value={form.shipmentDate} onChange={e => setForm({...form, shipmentDate: e.target.value})} required />
        <select className="border border-slate-300 p-2 rounded bg-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-700" value={form.shipmentStatus} onChange={e => setForm({...form, shipmentStatus: e.target.value})}>
          <option value="Pending">Pending Assignment</option>
          <option value="In Transit">In Transit Outbound</option>
          <option value="Delivered">Delivered Safely</option>
        </select>
        <input placeholder="Target Destination City" className="border border-slate-300 p-2 rounded bg-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none" value={form.destination} onChange={e => setForm({...form, destination: e.target.value})} required />
        <select className="border border-slate-300 p-2 rounded bg-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-700 md:col-span-2" value={form.supplierCode} onChange={e => setForm({...form, supplierCode: e.target.value})} required>
          <option value="">-- Map Source Sourcing Supplier --</option>
          {suppliers.map(sup => <option key={sup.supplierCode} value={sup.supplierCode}>{sup.supplierName} ({sup.supplierCode})</option>)}
        </select>
        <button type="submit" className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold p-2.5 rounded text-sm md:col-span-2 transition shadow-sm">
          {editingId ? 'Apply Update Modifiers' : 'Publish Tracking Node'}
        </button>
      </form>

      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider">
              <th className="p-3">Shipment #</th><th className="p-3">Date</th><th className="p-3">Status</th><th className="p-3">Destination</th><th className="p-3">Supplier ID</th><th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {shipments.map(s => (
              <tr key={s.shipmentNumber} className="hover:bg-slate-50/80 transition">
                <td className="p-3 font-mono font-bold text-emerald-700">{s.shipmentNumber}</td>
                <td className="p-3">{s.shipmentDate.substring(0, 10)}</td>
                <td className="p-3"><span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">{s.shipmentStatus}</span></td>
                <td className="p-3 font-medium">{s.destination}</td>
                <td className="p-3 font-mono text-slate-500">{s.supplierCode || 'Unlinked'}</td>
                <td className="p-3 flex justify-center space-x-3 font-semibold text-xs">
                  <button onClick={() => handleEdit(s)} className="text-indigo-600 hover:underline">Edit</button>
                  <button onClick={() => handleDelete(s.shipmentNumber)} className="text-rose-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Addshipment;