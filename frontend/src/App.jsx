import React, { useState } from 'react';
import AppLayout from './component/AppLayout';
import DashboardOverview from './pages/DashboardOverview';
import Addsupplier from './pages/Addsupplier';
import Addshipment from './pages/Addshipment';
import Addelivery from './pages/Addelivery';
import Report from './pages/Report';
import CreateAccount from './pages/CreateAccount';
import Login from './pages/Login';

function App() {
  // Itangiriro ry'amapaji (Default component node view)
  const [currentPage, setCurrentPage] = useState('dashboard'); 

  // Gucunga guhinduranya amapaji bishingiye ku mamenyu
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardOverview onNavigate={setCurrentPage} />;
      case 'supplier':
        return <Addsupplier onNavigate={setCurrentPage} />;
      case 'shipment':
        return <Addshipment onNavigate={setCurrentPage} />;
      case 'delivery':
        return <Addelivery onNavigate={setCurrentPage} />;
      case 'report':
        return <Report onNavigate={setCurrentPage} />;
      case 'register':
        return <CreateAccount onNavigate={setCurrentPage} />;
      case 'login':
        return <Login onNavigate={setCurrentPage} />;
      default:
        return <DashboardOverview onNavigate={setCurrentPage} />;
    }
  };

  return (
    /* Simbura ibyari birimo byose ubihe uyu murongo:
      Kuko AppLayout isanzwe ifite Imenyu (Menu/Sidebar) imbere yayo, 
      uhaherereza furemu y'amapaji gusa kugira ngo ireke kwisubiramo kabiri!
    */
    <AppLayout activePage={currentPage} onNavigate={setCurrentPage}>
      <div className="p-2">
        {renderPage()}
      </div>
    </AppLayout>
  );
}

export default App;