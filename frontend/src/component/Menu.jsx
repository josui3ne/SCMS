import React from 'react';

function Menu({ activePage, onNavigate }) {
  // Urutonde rw'amamenu ahura neza n'amapaji yawe
  const menuItems = [
    { id: 'dashboard', label: 'Operational Dashboard' },
    { id: 'supplier', label: 'Add Supplier' },
    { id: 'shipment', label: 'Add Shipment' },
    { id: 'delivery', label: 'Add Delivery' },
    { id: 'report', label: 'Reports' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3">
        Navigation
      </div>
      <nav className="space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${
              activePage === item.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            {item.label}
          </button>
        ))}

        <hr className="my-4 border-slate-200" />

        {/* Akabuto ko Gusohoka mu Sisitemu */}
        <button
          onClick={() => onNavigate('login')}
          className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold text-rose-600 hover:bg-rose-50 transition"
        >
          Logout
        </button>
      </nav>
    </div>
  );
}

export default Menu;