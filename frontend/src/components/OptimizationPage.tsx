import React, { useState } from 'react';
import { Zap, CheckCircle, XCircle, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';
import '../styles/pages.css';

interface OptimizationOption {
  id: string;
  name: string;
  description: string;
  climateScore: number;
  economicScore: number;
  ecologicalScore: number;
  cost: string;
  timeline: string;
  pros: string[];
  cons: string[];
}

const OptimizationPage: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [weights, setWeights] = useState({
    climate: 40,
    economic: 30,
    ecological: 30,
  });

  const options: OptimizationOption[] = [
    {
      id: 'green-roofs',
      name: 'Green Roof Initiative',
      description: 'Install green roofs on 60% of commercial buildings',
      climateScore: 85,
      economicScore: 70,
      ecologicalScore: 90,
      cost: '$2.5M',
      timeline: '3-5 years',
      pros: ['Reduces heat island effect', 'Improves air quality', 'Long-term cost savings'],
      cons: ['High initial investment', 'Maintenance requirements'],
    },
    {
      id: 'transit-expansion',
      name: 'Public Transit Expansion',
      description: 'Expand metro and bus networks by 40%',
      climateScore: 90,
      economicScore: 75,
      ecologicalScore: 85,
      cost: '$15M',
      timeline: '5-7 years',
      pros: ['Reduces traffic congestion', 'Lowers emissions', 'Improves accessibility'],
      cons: ['Large infrastructure cost', 'Long implementation time'],
    },
    {
      id: 'renewable-energy',
      name: 'Renewable Energy Grid',
      description: 'Transition to 80% renewable energy sources',
      climateScore: 95,
      economicScore: 80,
      ecologicalScore: 85,
      cost: '$50M',
      timeline: '8-10 years',
      pros: ['Significant CO₂ reduction', 'Energy independence', 'Long-term savings'],
      cons: ['Very high initial cost', 'Requires grid upgrades'],
    },
    {
      id: 'urban-forest',
      name: 'Urban Forest Program',
      description: 'Plant 100,000 trees across the city',
      climateScore: 80,
      economicScore: 85,
      ecologicalScore: 95,
      cost: '$5M',
      timeline: '2-4 years',
      pros: ['High biodiversity impact', 'Moderate cost', 'Quick implementation'],
      cons: ['Requires ongoing maintenance', 'Space constraints'],
    },
    {
      id: 'smart-buildings',
      name: 'Smart Building Retrofit',
      description: 'Upgrade 500 buildings with IoT energy management',
      climateScore: 75,
      economicScore: 90,
      ecologicalScore: 70,
      cost: '$12M',
      timeline: '4-6 years',
      pros: ['High ROI', 'Immediate energy savings', 'Scalable solution'],
      cons: ['Technology dependency', 'Training required'],
    },
  ];

  const calculateWeightedScore = (option: OptimizationOption) => {
    return Math.round(
      (option.climateScore * weights.climate / 100) +
      (option.economicScore * weights.economic / 100) +
      (option.ecologicalScore * weights.ecological / 100)
    );
  };

  const sortedOptions = [...options].sort((a, b) => 
    calculateWeightedScore(b) - calculateWeightedScore(a)
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">AI Optimization</h1>
        <p className="page-subtitle">Generate and compare optimized design alternatives with trade-off analysis</p>
      </div>

      <div className="optimization-controls">
        <div className="weights-panel">
          <h3>Optimization Weights</h3>
          <div className="weight-controls">
            <div className="weight-item">
              <label>Climate Resilience</label>
              <input
                type="range"
                min="0"
                max="100"
                value={weights.climate}
                onChange={(e) => setWeights({ ...weights, climate: Number(e.target.value) })}
                className="slider"
              />
              <span>{weights.climate}%</span>
            </div>
            <div className="weight-item">
              <label>Economic Viability</label>
              <input
                type="range"
                min="0"
                max="100"
                value={weights.economic}
                onChange={(e) => setWeights({ ...weights, economic: Number(e.target.value) })}
                className="slider"
              />
              <span>{weights.economic}%</span>
            </div>
            <div className="weight-item">
              <label>Ecological Health</label>
              <input
                type="range"
                min="0"
                max="100"
                value={weights.ecological}
                onChange={(e) => setWeights({ ...weights, ecological: Number(e.target.value) })}
                className="slider"
              />
              <span>{weights.ecological}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="options-grid">
        {sortedOptions.map((option, index) => {
          const weightedScore = calculateWeightedScore(option);
          return (
            <div
              key={option.id}
              className={`optimization-card ${selectedOption === option.id ? 'selected' : ''}`}
              onClick={() => setSelectedOption(selectedOption === option.id ? null : option.id)}
            >
              <div className="optimization-card-header">
                <div className="optimization-rank">#{index + 1}</div>
                <div className="optimization-title-section">
                  <h3>{option.name}</h3>
                  <p>{option.description}</p>
                </div>
                <div className="optimization-score">
                  <Zap style={{ color: '#facc15' }} />
                  <span>{weightedScore}</span>
                </div>
              </div>

              <div className="optimization-metrics">
                <div className="metric-item">
                  <TrendingUp style={{ color: '#22d3ee' }} />
                  <span>Climate: {option.climateScore}</span>
                </div>
                <div className="metric-item">
                  <BarChart3 style={{ color: '#4ade80' }} />
                  <span>Economic: {option.economicScore}</span>
                </div>
                <div className="metric-item">
                  <TrendingDown style={{ color: '#14b8a6' }} />
                  <span>Ecological: {option.ecologicalScore}</span>
                </div>
              </div>

              <div className="optimization-details">
                <div className="detail-row">
                  <span className="detail-label">Cost:</span>
                  <span className="detail-value">{option.cost}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Timeline:</span>
                  <span className="detail-value">{option.timeline}</span>
                </div>
              </div>

              {selectedOption === option.id && (
                <div className="optimization-expanded">
                  <div className="pros-cons">
                    <div className="pros">
                      <h4><CheckCircle style={{ color: '#4ade80' }} /> Pros</h4>
                      <ul>
                        {option.pros.map((pro, i) => (
                          <li key={i}>{pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="cons">
                      <h4><XCircle style={{ color: '#f87171' }} /> Cons</h4>
                      <ul>
                        {option.cons.map((con, i) => (
                          <li key={i}>{con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OptimizationPage;

