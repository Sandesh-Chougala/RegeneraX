import React from 'react';
import { 
  LayoutDashboard, 
  Map, 
  BarChart3, 
  Zap, 
  Settings, 
  FileText,
  Users,
  X
} from 'lucide-react';
import { useDashboardStore } from '../store/dashboardStore';
import '../styles/sidebar.css';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'map', label: 'Map View', icon: Map },
  { id: 'simulations', label: 'Simulations', icon: BarChart3 },
  { id: 'optimization', label: 'AI Optimization', icon: Zap },
  { id: 'scenarios', label: 'Scenarios', icon: FileText },
  { id: 'collaboration', label: 'Collaboration', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const Sidebar: React.FC = () => {
  const { sidebarOpen, activeView, setActiveView, toggleSidebar } = useDashboardStore();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`sidebar ${!sidebarOpen ? 'sidebar-hidden' : ''}`}
      >
        {/* Header */}
        <div className="sidebar-header">
          <div className="sidebar-logo-container">
            <div className="sidebar-logo-icon">
              <Zap />
            </div>
            <div className="sidebar-logo-text">
              <h1>RegeneraX</h1>
              <p>Urban Intelligence</p>
            </div>
          </div>
          <button
            onClick={toggleSidebar}
            className="sidebar-close-button"
          >
            <X />
          </button>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <div className="sidebar-nav-label">
            <p>Navigation</p>
          </div>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveView(item.id);
                  if (window.innerWidth < 1024) {
                    toggleSidebar();
                  }
                }}
                className={`sidebar-nav-item ${isActive ? 'sidebar-nav-item-active' : ''}`}
              >
                <Icon />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Profile */}
        <div className="sidebar-profile">
          <div className="sidebar-profile-card">
            <div className="sidebar-profile-avatar">
              <span>U</span>
            </div>
            <div className="sidebar-profile-info">
              <p>Urban Planner</p>
              <p>planner@regenerax.io</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
