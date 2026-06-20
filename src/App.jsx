import React, { useState } from 'react';
import {
  Cloud,
  LayoutDashboard,
  Users,
  Package,
  Key,
  Globe,
  FileText,
  CreditCard,
  MessageSquare,
  BarChart2,
  Settings,
  ChevronDown
} from 'lucide-react';
import './views.css'; // New views styles

// Import all views
import DashboardView from './pages/DashboardView';
import CustomersView from './pages/CustomersView';
import PackagesView from './pages/PackagesView';
import LicensesView from './pages/LicensesView';
import DomainsView from './pages/DomainsView';
import InvoicesView from './pages/InvoicesView';
import PaymentsView from './pages/PaymentsView';
import SupportView from './pages/SupportView';
import ReportsView from './pages/ReportsView';
import SettingsView from './pages/SettingsView';

const SidebarItem = ({ icon: Icon, label, active }) => (
  <div className={`nav-item ${active ? 'active' : ''}`}>
    <Icon size={20} />
    <span>{label}</span>
  </div>
);

function App() {
  const [activeTab, setActiveTab] = useState('Anasayfa');

  const menuItems = [
    { label: 'Anasayfa', icon: LayoutDashboard },
    { label: 'Müşteriler', icon: Users },
    { label: 'Paket Yönetimi', icon: Package },
    { label: 'Lisanslar', icon: Key },
    { label: 'Domain Yönetimi', icon: Globe },
    { label: 'Faturalar', icon: FileText },
    { label: 'Ödemeler', icon: CreditCard },
    { label: 'Destek Talepleri', icon: MessageSquare },
    { label: 'Raporlar', icon: BarChart2 },
    { label: 'Ayarlar', icon: Settings },
  ];

  // Function to render the active view
  const renderView = () => {
    switch(activeTab) {
      case 'Anasayfa': return <DashboardView />;
      case 'Müşteriler': return <CustomersView />;
      case 'Paket Yönetimi': return <PackagesView />;
      case 'Lisanslar': return <LicensesView />;
      case 'Domain Yönetimi': return <DomainsView />;
      case 'Faturalar': return <InvoicesView />;
      case 'Ödemeler': return <PaymentsView />;
      case 'Destek Talepleri': return <SupportView />;
      case 'Raporlar': return <ReportsView />;
      case 'Ayarlar': return <SettingsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="app-container">
      {/* SIDEBAR */}
      <div className="sidebar">
        <div className="sidebar-header">
          <Cloud size={28} />
          <span>Bayi Yönetim Paneli</span>
        </div>
        <div className="sidebar-nav">
          {menuItems.map((item, idx) => (
            <div key={idx} onClick={() => setActiveTab(item.label)}>
              <SidebarItem
                icon={item.icon}
                label={item.label}
                active={activeTab === item.label}
              />
            </div>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="main-content">
        <div className="header">
          <div className="header-title">{activeTab === 'Anasayfa' ? 'Anasayfa' : activeTab}</div>
          <div className="user-profile">
            <img src="https://i.pravatar.cc/150?img=11" alt="User" className="user-avatar" />
            <div className="user-info">
              <span className="user-name">Ahmet Yılmaz</span>
              <span className="user-role">Bayi</span>
            </div>
            <ChevronDown size={16} color="#64748b" />
          </div>
        </div>

        {/* Dynamic Content Rendering */}
        {renderView()}

      </div>
    </div>
  );
}

export default App;
