import React, { useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import Menu from './Menu';

export default function AppLayout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden font-sans">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex md:w-64 md:flex-col bg-slate-900 text-white">
        <div className="p-5 text-xl font-bold tracking-wider border-b border-slate-800 text-teal-400">
          PayMaster Ltd.
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <Menu />
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-col flex-1 w-full overflow-hidden">
        {/* Mobile Navbar Header */}
        <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 md:hidden shadow-sm">
          <div className="text-lg font-bold text-slate-800">PayMaster EPMS</div>
          <button 
            onClick={() => setIsMobileOpen(!isMobileOpen)} 
            className="p-2 text-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </header>

        {/* Mobile Dropdown Drawer */}
        {isMobileOpen && (
          <div className="md:hidden bg-slate-800 px-4 py-3 space-y-1 border-b border-slate-700 text-white">
            <Menu closeMobile={() => setIsMobileOpen(false)} />
          </div>
        )}

        {/* Dynamic View Viewport */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}