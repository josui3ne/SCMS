import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Report() {
  const [reports, setReports] = useState([]);
  const [timeframe, setTimeframe] = useState('daily');

  const fetchFilteredReport = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/reports?filter=${timeframe}`);
      setReports(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchFilteredReport(); }, [timeframe]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-3">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">Supply Chain Performance Report</h2>
          <p className="text-xs text-slate-500">Cross-table metrics generated live via conditional database intervals.</p>
        </div>
        
        {/* Responsive Segmented Selection Filters */}
        <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-300 w-full sm:w-auto">
          {['daily', 'weekly', 'monthly'].map((filter) => (
            <button
              key={filter}
              onClick={() => setTimeframe(filter)}
              className={`flex-1 sm:flex-none px-4 py-1.5 rounded-md capitalize text-xs font-black tracking-wide transition-all ${
                timeframe === filter ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900 text-white text-xs font-bold uppercase tracking-wider">
              <th className="p-3">Shipment Ref</th>
              <th className="p-3">Dispatch Date</th>
              <th className="p-3">Assigned Supplier</th>
              <th className="p-3">Target Destination</th>
              <th className="p-3">Ship Status</th>
              <th className="p-3">Delivery ID</th>
              <th className="p-3">Qty Confirmed</th>
              <th className="p-3">Receipt Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-xs text-slate-700">
            {reports.length === 0 ? (
              <tr>
                <td colSpan="8" className="p-8 text-center text-slate-400 font-medium italic">
                  No logistics movements mapped during this evaluation timeline interval.
                </td>
              </tr>
            ) : (
              reports.map((r, index) => (
                <tr key={index} className="hover:bg-indigo-50/40 transition">
                  <td className="p-3 font-mono font-bold text-slate-900">{r.shipmentNumber}</td>
                  <td className="p-3 text-slate-500 font-medium">{r.shipmentDate ? r.shipmentDate.substring(0, 10) : '-'}</td>
                  <td className="p-3 font-semibold text-slate-900">{r.supplierName || 'N/A'}</td>
                  <td className="p-3 font-medium text-slate-700">{r.destination}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${r.shipmentStatus === 'Delivered' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>{r.shipmentStatus}</span>
                  </td>
                  <td className="p-3 font-mono text-slate-400">{r.deliveryCode || 'Unresolved'}</td>
                  <td className="p-3 font-bold text-slate-900">{r.quantityDelivered !== null ? `${r.quantityDelivered} items` : '0'}</td>
                  <td className="p-3">
                    {r.deliveryStatus ? (
                      <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded text-[10px] font-bold uppercase">{r.deliveryStatus}</span>
                    ) : <span className="text-slate-300">-</span>}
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

export default Report;