import React, { useState, useEffect } from 'react';
import axios from 'axios';

function DashboardOverview({ onNavigate }) {
  const [metrics, setMetrics] = useState({
    totalSuppliers: 0,
    activeShipments: 0,
    completedDeliveries: 0,
    pendingIssues: 0
  });
  const [recentShipments, setRecentShipments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);
        
        // BIYONGEYEMO: { withCredentials: true } ishyizwe kuri buri request gufasha kwemera session cookies
        const suppliersRes = await axios.get('http://localhost:5000/api/suppliers', { withCredentials: true });
        const shipmentsRes = await axios.get('http://localhost:5000/api/shipments', { withCredentials: true });
        const deliveriesRes = await axios.get('http://localhost:5000/api/deliveries', { withCredentials: true });

        // Kubara metrics bishingiye ku madata avuye muri database
        const activeShips = shipmentsRes.data.filter(s => s.shipmentStatus === 'In Transit').length;
        const pendingShips = shipmentsRes.data.filter(s => s.shipmentStatus === 'Pending').length;
        const completeDels = deliveriesRes.data.filter(d => d.deliveryStatus === 'Completed').length;

        setMetrics({
          totalSuppliers: suppliersRes.data.length,
          activeShipments: activeShips,
          completedDeliveries: completeDels,
          pendingIssues: pendingShips
        });

        // Gufata imizigo 5 yanditswe vuba aha
        setRecentShipments(shipmentsRes.data.slice(0, 5));
      } catch (err) {
        console.error('Error hydrating dashboard cards:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-3">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-sm font-bold text-slate-500 tracking-wide animate-pulse">Assembling system matrix dashboard views...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome Heading Banner */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Supply Chain Operations Hub</h2>
        
      </div>

      
         

      {/* Two Column Layout Block for Quick Action Tools and Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table Column - Left Side (2/3 Grid Area) */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-black text-slate-900 tracking-tight">Recent Manifest Activity</h3>
            <button onClick={() => onNavigate('shipment')} className="text-xs font-bold text-indigo-600 hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="p-3">Shipment ID</th>
                  <th className="p-3">Destination</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {recentShipments.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="p-4 text-center text-slate-400 italic">No historical manifests established yet.</td>
                  </tr>
                ) : (
                  recentShipments.map((s) => (
                    <tr key={s.shipmentNumber} className="hover:bg-slate-50/50 transition">
                      <td className="p-3 font-mono font-bold text-slate-900">{s.shipmentNumber}</td>
                      <td className="p-3 font-medium">{s.destination}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          s.shipmentStatus === 'Delivered' ? 'bg-green-50 text-green-700 border border-green-100' :
                          s.shipmentStatus === 'In Transit' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'bg-slate-100 text-slate-600'
                        }`}>{s.shipmentStatus}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Operations Column - Right Side (1/3 Grid Area) */}
        <div className="space-y-3">
          <h3 className="text-base font-black text-slate-900 tracking-tight">Quick Operations</h3>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <button onClick={() => onNavigate('supplier')} className="w-full bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold border border-slate-300 p-3 rounded-lg text-left transition shadow-sm flex justify-between items-center">
              <span>Add New Supplier</span>
              <span className="text-slate-400">＋</span>
            </button>
            <button onClick={() => onNavigate('shipment')} className="w-full bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold border border-slate-300 p-3 rounded-lg text-left transition shadow-sm flex justify-between items-center">
              <span>Dispatch New Shipment</span>
              <span className="text-slate-400">＋</span>
            </button>
            <button onClick={() => onNavigate('delivery')} className="w-full bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold border border-slate-300 p-3 rounded-lg text-left transition shadow-sm flex justify-between items-center">
              <span>Log Intake Confirmation</span>
              <span className="text-slate-400">＋</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardOverview;