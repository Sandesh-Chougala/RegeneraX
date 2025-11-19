import React, { useState } from 'react';
import { FileText, Plus, Trash2, Edit2, Download, Share2 } from 'lucide-react';
import '../styles/pages.css';

interface Scenario {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  lastModified: string;
  status: 'draft' | 'active' | 'archived';
}

const ScenariosPage: React.FC = () => {
  const [scenarios, setScenarios] = useState<Scenario[]>([
    {
      id: '1',
      name: 'Sustainable Growth 2030',
      description: 'Comprehensive plan focusing on green infrastructure and renewable energy',
      createdAt: '2024-01-15',
      lastModified: '2024-11-19',
      status: 'active',
    },
    {
      id: '2',
      name: 'Climate Resilience Initiative',
      description: 'Flood mitigation and heat reduction strategies',
      createdAt: '2024-03-20',
      lastModified: '2024-11-18',
      status: 'active',
    },
    {
      id: '3',
      name: 'Economic Development Plan',
      description: 'Balancing growth with environmental sustainability',
      createdAt: '2024-05-10',
      lastModified: '2024-11-15',
      status: 'draft',
    },
    {
      id: '4',
      name: 'Urban Green Corridor',
      description: 'Connecting parks and green spaces across the city',
      createdAt: '2024-02-28',
      lastModified: '2024-10-30',
      status: 'archived',
    },
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newScenario, setNewScenario] = useState({ name: '', description: '' });

  const handleCreateScenario = () => {
    if (newScenario.name.trim()) {
      const scenario: Scenario = {
        id: Date.now().toString(),
        name: newScenario.name,
        description: newScenario.description,
        createdAt: new Date().toISOString().split('T')[0],
        lastModified: new Date().toISOString().split('T')[0],
        status: 'draft',
      };
      setScenarios([scenario, ...scenarios]);
      setNewScenario({ name: '', description: '' });
      setShowCreateModal(false);
    }
  };

  const handleDeleteScenario = (id: string) => {
    setScenarios(scenarios.filter(s => s.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#4ade80';
      case 'draft': return '#facc15';
      case 'archived': return '#94a3b8';
      default: return '#94a3b8';
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Scenarios</h1>
          <p className="page-subtitle">Create, compare, and manage urban planning scenarios</p>
        </div>
        <button
          className="primary-button"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus />
          New Scenario
        </button>
      </div>

      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Create New Scenario</h2>
            <div className="form-group">
              <label>Scenario Name</label>
              <input
                type="text"
                value={newScenario.name}
                onChange={(e) => setNewScenario({ ...newScenario, name: e.target.value })}
                placeholder="Enter scenario name"
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={newScenario.description}
                onChange={(e) => setNewScenario({ ...newScenario, description: e.target.value })}
                placeholder="Describe the scenario"
                rows={4}
              />
            </div>
            <div className="modal-actions">
              <button className="secondary-button" onClick={() => setShowCreateModal(false)}>
                Cancel
              </button>
              <button className="primary-button" onClick={handleCreateScenario}>
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="scenarios-grid">
        {scenarios.map(scenario => (
          <div key={scenario.id} className="scenario-card">
            <div className="scenario-card-header">
              <div className="scenario-title-section">
                <FileText style={{ color: '#22d3ee' }} />
                <div>
                  <h3>{scenario.name}</h3>
                  <span
                    className="scenario-status"
                    style={{ backgroundColor: `${getStatusColor(scenario.status)}20`, color: getStatusColor(scenario.status) }}
                  >
                    {scenario.status}
                  </span>
                </div>
              </div>
              <div className="scenario-actions">
                <button className="icon-button" title="Edit">
                  <Edit2 />
                </button>
                <button className="icon-button" title="Share">
                  <Share2 />
                </button>
                <button className="icon-button" title="Download">
                  <Download />
                </button>
                <button className="icon-button" title="Delete" onClick={() => handleDeleteScenario(scenario.id)}>
                  <Trash2 />
                </button>
              </div>
            </div>
            <p className="scenario-description">{scenario.description}</p>
            <div className="scenario-meta">
              <span>Created: {scenario.createdAt}</span>
              <span>Modified: {scenario.lastModified}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScenariosPage;

