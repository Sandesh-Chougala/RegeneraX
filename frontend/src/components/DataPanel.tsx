import React from 'react';
import { ChevronDown, ChevronUp, TrendingUp } from 'lucide-react';
import { useDashboardStore } from '../store/dashboardStore';
import '../styles/datapanel.css';

interface DataPanelProps {
  id: string;
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
}

const DataPanel: React.FC<DataPanelProps> = ({ id, title, icon: Icon, children }) => {
  const { dataPanels, togglePanel, collapsePanel } = useDashboardStore();
  const panel = dataPanels.find((p) => p.id === id);

  if (!panel) return null;

  const { isOpen, isCollapsed } = panel;

  return (
    <div className="data-panel">
      {/* Panel Header */}
      <div
        className="data-panel-header"
        onClick={() => togglePanel(id)}
      >
        <div className="data-panel-header-left">
          <div className="data-panel-icon-container">
            <Icon />
          </div>
          <div>
            <h3 className="data-panel-title">{title}</h3>
            <p className="data-panel-subtitle">Real-time data</p>
          </div>
        </div>
        <div className="data-panel-header-right">
          <button
            onClick={(e) => {
              e.stopPropagation();
              collapsePanel(id);
            }}
            className="data-panel-collapse-button"
          >
            {isCollapsed ? (
              <ChevronDown />
            ) : (
              <ChevronUp />
            )}
          </button>
        </div>
      </div>

      {/* Panel Content */}
      {isOpen && !isCollapsed && (
        <div className="data-panel-content">
          {children}
        </div>
      )}
    </div>
  );
};

// Sample data components
const ClimatePanelContent: React.FC = () => (
  <div className="panel-content">
    <div className="panel-grid">
      <div className="panel-card">
        <p className="panel-card-label">Temperature</p>
        <p className="panel-card-value">24°C</p>
        <p className="panel-card-change panel-card-change-positive">↓ 2°C from avg</p>
      </div>
      <div className="panel-card">
        <p className="panel-card-label">CO₂ Level</p>
        <p className="panel-card-value">412 ppm</p>
        <p className="panel-card-change panel-card-change-negative">↑ 5 ppm</p>
      </div>
    </div>
    <div className="panel-progress-container">
      <p className="panel-progress-label">Air Quality Index</p>
      <div className="panel-progress-bar-container">
        <div className="panel-progress-bar">
          <div className="panel-progress-bar-fill panel-progress-bar-fill-green" />
        </div>
        <span className="panel-progress-text panel-progress-text-green">Good</span>
      </div>
    </div>
  </div>
);

const EconomicPanelContent: React.FC = () => (
  <div className="panel-content">
    <div className="panel-grid">
      <div className="panel-card">
        <p className="panel-card-label">GDP Growth</p>
        <p className="panel-card-value">3.2%</p>
        <p className="panel-card-change panel-card-change-positive">↑ 0.3%</p>
      </div>
      <div className="panel-card">
        <p className="panel-card-label">Unemployment</p>
        <p className="panel-card-value">4.1%</p>
        <p className="panel-card-change panel-card-change-positive">↓ 0.2%</p>
      </div>
    </div>
    <div className="panel-progress-container">
      <p className="panel-progress-label">Housing Index</p>
      <div className="panel-trend-container">
        <TrendingUp className="panel-trend-icon" />
        <span className="panel-trend-text">Stable growth trend</span>
      </div>
    </div>
  </div>
);

const EcologicalPanelContent: React.FC = () => (
  <div className="panel-content">
    <div className="panel-grid">
      <div className="panel-card">
        <p className="panel-card-label">Green Space</p>
        <p className="panel-card-value">32%</p>
        <p className="panel-card-change panel-card-change-positive">↑ 2% this year</p>
      </div>
      <div className="panel-card">
        <p className="panel-card-label">Biodiversity</p>
        <p className="panel-card-value">High</p>
        <p className="panel-card-change panel-card-change-positive">Stable</p>
      </div>
    </div>
    <div className="panel-progress-container">
      <p className="panel-progress-label">Water Quality</p>
      <div className="panel-progress-bar-container">
        <div className="panel-progress-bar">
          <div className="panel-progress-bar-fill panel-progress-bar-fill-cyan" />
        </div>
        <span className="panel-progress-text panel-progress-text-cyan">Excellent</span>
      </div>
    </div>
  </div>
);

export default DataPanel;
export { ClimatePanelContent, EconomicPanelContent, EcologicalPanelContent };
