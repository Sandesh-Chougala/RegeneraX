import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import { Calendar, TrendingUp, AlertTriangle, Droplet } from 'lucide-react';
import '../styles/pages.css';

const SimulationsPage: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState('baseline');
  const [timeline, setTimeline] = useState(20);

  const scenarios = [
    { id: 'baseline', name: 'Baseline', color: '#64748b' },
    { id: 'optimistic', name: 'Optimistic', color: '#22d3ee' },
    { id: 'pessimistic', name: 'Pessimistic', color: '#f87171' },
  ];

  // Sample data for CO₂ predictions
  const co2Data = {
    labels: Array.from({ length: timeline }, (_, i) => 2024 + i),
    datasets: scenarios.map(scenario => ({
      label: scenario.name,
      data: Array.from({ length: timeline }, (_, i) => {
        const base = 400 + (i * 2);
        if (scenario.id === 'optimistic') return base - (i * 0.5);
        if (scenario.id === 'pessimistic') return base + (i * 1.5);
        return base;
      }),
      borderColor: scenario.color,
      backgroundColor: `${scenario.color}20`,
      tension: 0.4,
    })),
  };

  const temperatureData = {
    labels: Array.from({ length: timeline }, (_, i) => 2024 + i),
    datasets: scenarios.map(scenario => ({
      label: scenario.name,
      data: Array.from({ length: timeline }, (_, i) => {
        const base = 24 + (i * 0.1);
        if (scenario.id === 'optimistic') return base - (i * 0.02);
        if (scenario.id === 'pessimistic') return base + (i * 0.05);
        return base;
      }),
      borderColor: scenario.color,
      backgroundColor: `${scenario.color}20`,
      tension: 0.4,
    })),
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#cbd5e1',
        },
      },
    },
    scales: {
      x: {
        ticks: { color: '#94a3b8' },
        grid: { color: '#334155' },
      },
      y: {
        ticks: { color: '#94a3b8' },
        grid: { color: '#334155' },
      },
    },
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Future Simulations</h1>
        <p className="page-subtitle">10-20 year timeline predictions for climate, economic, and ecological metrics</p>
      </div>

      <div className="page-controls">
        <div className="control-group">
          <label className="control-label">Timeline (Years)</label>
          <input
            type="range"
            min="10"
            max="20"
            value={timeline}
            onChange={(e) => setTimeline(Number(e.target.value))}
            className="slider"
          />
          <span className="slider-value">{timeline} years</span>
        </div>
        <div className="scenario-selector">
          {scenarios.map(scenario => (
            <button
              key={scenario.id}
              onClick={() => setSelectedScenario(scenario.id)}
              className={`scenario-button ${selectedScenario === scenario.id ? 'active' : ''}`}
              style={{ borderColor: scenario.color }}
            >
              <div className="scenario-indicator" style={{ backgroundColor: scenario.color }} />
              {scenario.name}
            </button>
          ))}
        </div>
      </div>

      <div className="simulation-grid">
        <div className="simulation-card">
          <div className="simulation-card-header">
            <Droplet className="simulation-icon" style={{ color: '#22d3ee' }} />
            <h3>CO₂ Levels (ppm)</h3>
          </div>
          <div className="chart-container">
            <Line data={co2Data} options={chartOptions} />
          </div>
          <div className="simulation-stats">
            <div className="stat-item">
              <span className="stat-label">Current</span>
              <span className="stat-value">412 ppm</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Projected ({timeline}yr)</span>
              <span className="stat-value">
                {scenarios.find(s => s.id === selectedScenario)?.id === 'optimistic' ? '398' : 
                 scenarios.find(s => s.id === selectedScenario)?.id === 'pessimistic' ? '445' : '432'} ppm
              </span>
            </div>
          </div>
        </div>

        <div className="simulation-card">
          <div className="simulation-card-header">
            <TrendingUp className="simulation-icon" style={{ color: '#facc15' }} />
            <h3>Temperature (°C)</h3>
          </div>
          <div className="chart-container">
            <Line data={temperatureData} options={chartOptions} />
          </div>
          <div className="simulation-stats">
            <div className="stat-item">
              <span className="stat-label">Current</span>
              <span className="stat-value">24°C</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Projected ({timeline}yr)</span>
              <span className="stat-value">
                {scenarios.find(s => s.id === selectedScenario)?.id === 'optimistic' ? '25.2' : 
                 scenarios.find(s => s.id === selectedScenario)?.id === 'pessimistic' ? '26.8' : '26.0'}°C
              </span>
            </div>
          </div>
        </div>

        <div className="simulation-card">
          <div className="simulation-card-header">
            <AlertTriangle className="simulation-icon" style={{ color: '#f87171' }} />
            <h3>Flood Risk Assessment</h3>
          </div>
          <div className="risk-assessment">
            <div className="risk-meter">
              <div className="risk-bar">
                <div 
                  className="risk-fill" 
                  style={{ 
                    width: `${selectedScenario === 'optimistic' ? 25 : selectedScenario === 'pessimistic' ? 75 : 50}%`,
                    backgroundColor: selectedScenario === 'optimistic' ? '#4ade80' : selectedScenario === 'pessimistic' ? '#f87171' : '#facc15'
                  }}
                />
              </div>
              <span className="risk-label">
                {selectedScenario === 'optimistic' ? 'Low Risk' : selectedScenario === 'pessimistic' ? 'High Risk' : 'Moderate Risk'}
              </span>
            </div>
            <div className="risk-details">
              <p>Based on {timeline}-year projection, flood risk is expected to {selectedScenario === 'optimistic' ? 'decrease' : selectedScenario === 'pessimistic' ? 'increase significantly' : 'remain stable'}.</p>
            </div>
          </div>
        </div>

        <div className="simulation-card">
          <div className="simulation-card-header">
            <Calendar className="simulation-icon" style={{ color: '#a855f7' }} />
            <h3>Key Milestones</h3>
          </div>
          <div className="milestones">
            <div className="milestone-item">
              <div className="milestone-year">2026</div>
              <div className="milestone-content">
                <strong>Green Infrastructure Expansion</strong>
                <p>Target: 35% green space coverage</p>
              </div>
            </div>
            <div className="milestone-item">
              <div className="milestone-year">2029</div>
              <div className="milestone-content">
                <strong>Carbon Neutrality Initiative</strong>
                <p>50% reduction in CO₂ emissions</p>
              </div>
            </div>
            <div className="milestone-item">
              <div className="milestone-year">2034</div>
              <div className="milestone-content">
                <strong>Sustainable Transport Network</strong>
                <p>80% public transport adoption</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimulationsPage;

