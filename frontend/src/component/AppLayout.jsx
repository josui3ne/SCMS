import React from 'react';
import Menu from './Menu';

function AppLayout({ children, currentPage, onNavigate }) {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased">
      {/* Dynamic Header */}
      <header className="bg-indigo-700 text-white shadow-md px-6 py-4 flex flex-col md:flex-row justify-between items-center border-b border-indigo-800">
        <div className="text-center md:text-left mb-2 md:mb-0">
          <h1 className="text-2xl font-black tracking-tight">SupplyNet Ltd</h1>
          <p className="text-xs text-indigo-200 font-semibold tracking-wide">Musanze Supply Chain System Dashboard</p>
        </div>
        
      </header>

      {/* Main Responsive Grid Layout */}
      <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto p-4 md:p-6 gap-6">
        <aside className="w-full md:w-64 shrink-0">
          <Menu currentPage={currentPage} onNavigate={onNavigate} />
        </aside>
        <main className="flex-1 bg-white p-4 md:p-6 rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AppLayout;