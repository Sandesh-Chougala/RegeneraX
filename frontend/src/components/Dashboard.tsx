import React from 'react';
import { Menu } from 'lucide-react';
import { useDashboardStore } from '../store/dashboardStore';
import MapView from './MapView';
import DataPanel from './DataPanel';
import { Droplets, DollarSign, Leaf } from 'lucide-react';
import { ClimatePanelContent, EconomicPanelContent, EcologicalPanelContent } from './DataPanel';
import '../styles/dashboard.css';

const Dashboard: React.FC = () => {
  const { toggleSidebar } = useDashboardStore();

  return (
    <div className="dashboard">
      {/* Top Bar */}
      <header className="dashboard-header">
        <button
          onClick={toggleSidebar}
          className="dashboard-header-button"
        >
          <Menu style={{ width: '1.5rem', height: '1.5rem', color: '#cbd5e1' }} />
        </button>
        <h1 className="dashboard-header-title">RegeneraX</h1>
        <div className="dashboard-spacer" />
      </header>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Sidebar will be rendered here by App.tsx */}
        
        {/* Map and Panels Container */}
        <div className="dashboard-main">
          {/* Map View */}
          <div className="dashboard-map-container">
            <MapView />
          </div>

          {/* Data Panels */}
          <div className="dashboard-panels">
            <DataPanel id="climate" title="Climate Data" icon={Droplets}>
              <ClimatePanelContent />
            </DataPanel>

            <DataPanel id="economic" title="Economic Data" icon={DollarSign}>
              <EconomicPanelContent />
            </DataPanel>

            <DataPanel id="ecological" title="Ecological Data" icon={Leaf}>
              <EcologicalPanelContent />
            </DataPanel>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
