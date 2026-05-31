import React, { useState, useEffect } from 'react';
import axios from 'axios'; 

// Twongeyemo onNavigate nk'umuyoboro uhura na App.jsx
function Addelivery({ onNavigate }) {
  const [deliveries, setDeliveries] = useState([]);
  const [shipments, setShipments] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ deliveryCode: '', deliveryDate: '', quantityDelivered: '', deliveryStatus: 'In Transit', shipmentNumber: '' });

  // { withCredentials: true } yashyizweho kugira ngo backend itange amadata ya session neza
  const syncState = async () => {
    try {
      const dels = await axios.get('http://localhost:5000/api/deliveries', { withCredentials: true });
      const ships = await axios.get('http://localhost:5000/api/shipments', { withCredentials: true });
      setDeliveries(dels.data);
      setShipments(ships.data);
    } catch (err) { 
      console.error("Error fetching delivery state matrix:", err); 
    }
  };

  useEffect(() => { syncState(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/deliveries/${editingId}`, form, { withCredentials: true });
        setEditingId(null);
      } else {
        await axios.post('http://localhost:5000/api/deliveries', form, { withCredentials: true });
      }
      setForm({ deliveryCode: '', deliveryDate: '', quantityDelivered: '', deliveryStatus: 'In Transit', shipmentNumber: '' });
      syncState();
    } catch (err) { 
      console.error("Submission failed:", err); 
    }
  };

  const handleEdit = (d) => {
    setEditingId(d.deliveryCode);
    setForm({
      deliveryCode: d.deliveryCode,
      deliveryDate: d.deliveryDate ? d.deliveryDate.substring(0, 10) : '',
      quantityDelivered: d.quantityDelivered,
      deliveryStatus: d.deliveryStatus,
      shipmentNumber: d.shipmentNumber || ''
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Permanently wipe structural delivery manifest entry?")) {
      try {
        await axios.delete(`http://localhost:5000/api/deliveries/${id}`, { withCredentials: true });
        syncState();
      } catch (err) {
        console.error("Deletion failed:", err);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Umutwe wa Paji n'akabuto ko gusubira kuri Dashboard */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
            {editingId ? 'Modify Intake Delivery Slip' : 'Log Delivery Intake Settlement Slip'}
          </h2>
          <p className="text-xs text-slate-500">Record final physical item validation counts received on inventory delivery docks.</p>
        </div>
        <button 
          onClick={() => onNavigate('dashboard')} 
          className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold px-3 py-1.5 rounded-lg transition"
        >
          ← Back to Hub
        </button>
      </div>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="bg-slate-50 border border-slate-200 p-4 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-4">
        <input placeholder="Delivery Receipt Code (PK)" className="border border-slate-300 p-2 rounded bg-white text-sm font-mono focus:ring-2 focus:ring-indigo-500 outline-none" value={form.deliveryCode} onChange={e => setForm({...form, deliveryCode: e.target.value})} disabled={!!editingId} required />
        <input type="date" className="border border-slate-300 p-2 rounded bg-white text-sm text-slate-600 focus:ring-2 focus:ring-indigo-500 outline-none" value={form.deliveryDate} onChange={e => setForm({...form, deliveryDate: e.target.value})} required />
        <input placeholder="Physical Unit Item Count" type="number" className="border border-slate-300 p-2 rounded bg-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none" value={form.quantityDelivered} onChange={e => setForm({...form, quantityDelivered: e.target.value})} required />
        <select className="border border-slate-300 p-2 rounded bg-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-700" value={form.deliveryStatus} onChange={e => setForm({...form, deliveryStatus: e.target.value})}>
          <option value="In Transit">In Transit Review</option>
          <option value="Completed">Completed Intake Receipt</option>
          <option value="Rejected">Rejected Audit Check</option>
        </select>
        <select className="border border-slate-300 p-2 rounded bg-white text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-700 md:col-span-2" value={form.shipmentNumber} onChange={e => setForm({...form, shipmentNumber: e.target.value})} required>
          <option value="">-- Link Associated Parent Shipment Number --</option>
          {shipments.map(s => <option key={s.shipmentNumber} value={s.shipmentNumber}>Ref: {s.shipmentNumber} (To: {s.destination})</option>)}
        </select>
        <button type="submit" className="bg-amber-600 hover:bg-amber-700 text-white font-bold p-2.5 rounded text-sm md:col-span-2 transition shadow-sm">
          {editingId ? 'Modify Manifest Record' : 'Record Delivery Status'}
        </button>
      </form>

      {/* Table Section */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold text-[11px] uppercase tracking-wider">
              <th className="p-3">Delivery ID</th>
              <th className="p-3">Intake Date</th>
              <th className="p-3">Count Qty</th>
              <th className="p-3">Status</th>
              <th className="p-3">Shipment Ref</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
            {deliveries.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-4 text-center text-slate-400 italic">No delivery intake entries verified inside ledger data node.</td>
              </tr>
            ) : (
              deliveries.map(d => (
                <tr key={d.deliveryCode} className="hover:bg-slate-50/50 transition">
                  <td className="p-3 font-mono font-bold text-amber-700">{d.deliveryCode}</td>
                  <td className="p-3">{d.deliveryDate ? d.deliveryDate.substring(0, 10) : ''}</td>
                  <td className="p-3 font-bold text-slate-900">{d.quantityDelivered} items</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      d.deliveryStatus === 'Completed' ? 'bg-green-50 text-green-700 border border-green-200' :
                      d.deliveryStatus === 'Rejected' ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}>
                      {d.deliveryStatus}
                    </span>
                  </td>
                  <td className="p-3 font-mono text-indigo-600">{d.shipmentNumber}</td>
                  <td className="p-3 flex justify-center space-x-3 font-semibold">
                    <button onClick={() => handleEdit(d)} className="text-indigo-600 hover:underline">Edit</button>
                    <button onClick={() => handleDelete(d.deliveryCode)} className="text-rose-600 hover:underline">Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Addelivery;