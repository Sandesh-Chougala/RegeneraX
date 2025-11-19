import React from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import MapViewPage from './components/MapViewPage';
import SimulationsPage from './components/SimulationsPage';
import OptimizationPage from './components/OptimizationPage';
import ScenariosPage from './components/ScenariosPage';
import CollaborationPage from './components/CollaborationPage';
import SettingsPage from './components/SettingsPage';
import { useDashboardStore } from './store/dashboardStore';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, Filler } from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function App() {
  const { activeView } = useDashboardStore();

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'map':
        return <MapViewPage />;
      case 'simulations':
        return <SimulationsPage />;
      case 'optimization':
        return <OptimizationPage />;
      case 'scenarios':
        return <ScenariosPage />;
      case 'collaboration':
        return <CollaborationPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="App" style={{ height: '100vh', overflow: 'hidden' }}>
      <div style={{ display: 'flex', height: '100%' }}>
        <Sidebar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {renderActiveView()}
        </div>
      </div>
    </div>
  );
}

export default App;
