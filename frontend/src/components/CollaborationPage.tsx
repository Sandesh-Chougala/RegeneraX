import React, { useState } from 'react';
import { Users, MessageSquare, UserPlus, Bell, Search } from 'lucide-react';
import '../styles/pages.css';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  lastActive: string;
}

interface Message {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  type: 'message' | 'system';
}

const CollaborationPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'team' | 'chat'>('team');
  const [message, setMessage] = useState('');

  const teamMembers: TeamMember[] = [
    { id: '1', name: 'Sarah Chen', role: 'Urban Planner', avatar: 'SC', status: 'online', lastActive: 'now' },
    { id: '2', name: 'Michael Torres', role: 'Climate Scientist', avatar: 'MT', status: 'online', lastActive: '2 min ago' },
    { id: '3', name: 'Emily Johnson', role: 'Economist', avatar: 'EJ', status: 'away', lastActive: '15 min ago' },
    { id: '4', name: 'David Kim', role: 'Ecologist', avatar: 'DK', status: 'offline', lastActive: '1 hour ago' },
    { id: '5', name: 'Lisa Wang', role: 'Data Analyst', avatar: 'LW', status: 'online', lastActive: 'now' },
  ];

  const [messages] = useState<Message[]>([
    { id: '1', author: 'Sarah Chen', content: 'Just updated the climate projections for Q4', timestamp: '10:30 AM', type: 'message' },
    { id: '2', author: 'Michael Torres', content: 'Thanks! I\'ll review the new data', timestamp: '10:32 AM', type: 'message' },
    { id: '3', author: 'System', content: 'Emily Johnson joined the project', timestamp: '10:35 AM', type: 'system' },
    { id: '4', author: 'Lisa Wang', content: 'The economic impact analysis is ready for review', timestamp: '11:00 AM', type: 'message' },
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      // In a real app, this would send to a backend
      setMessage('');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return '#4ade80';
      case 'away': return '#facc15';
      case 'offline': return '#94a3b8';
      default: return '#94a3b8';
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Collaboration</h1>
        <p className="page-subtitle">Team workspace for sharing scenarios and insights</p>
      </div>

      <div className="collaboration-layout">
        <div className="collaboration-sidebar">
          <div className="tab-buttons">
            <button
              className={`tab-button ${activeTab === 'team' ? 'active' : ''}`}
              onClick={() => setActiveTab('team')}
            >
              <Users />
              Team
            </button>
            <button
              className={`tab-button ${activeTab === 'chat' ? 'active' : ''}`}
              onClick={() => setActiveTab('chat')}
            >
              <MessageSquare />
              Chat
            </button>
          </div>

          {activeTab === 'team' && (
            <div className="team-section">
              <div className="section-header">
                <h3>Team Members</h3>
                <button className="icon-button">
                  <UserPlus />
                </button>
              </div>
              <div className="search-box">
                <Search />
                <input type="text" placeholder="Search team members..." />
              </div>
              <div className="team-list">
                {teamMembers.map(member => (
                  <div key={member.id} className="team-member-item">
                    <div className="member-avatar-container">
                      <div className="member-avatar">{member.avatar}</div>
                      <div
                        className="member-status"
                        style={{ backgroundColor: getStatusColor(member.status) }}
                      />
                    </div>
                    <div className="member-info">
                      <div className="member-name">{member.name}</div>
                      <div className="member-role">{member.role}</div>
                    </div>
                    <div className="member-last-active">{member.lastActive}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'chat' && (
            <div className="chat-section">
              <div className="section-header">
                <h3>Recent Conversations</h3>
              </div>
              <div className="conversation-list">
                <div className="conversation-item active">
                  <div className="conversation-avatar">P</div>
                  <div className="conversation-info">
                    <div className="conversation-name">Project Team</div>
                    <div className="conversation-preview">Last message preview...</div>
                  </div>
                  <div className="conversation-badge">3</div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="collaboration-main">
          {activeTab === 'chat' && (
            <>
              <div className="chat-header">
                <h2>Project Team</h2>
                <div className="chat-actions">
                  <button className="icon-button">
                    <Bell />
                  </button>
                </div>
              </div>
              <div className="chat-messages">
                {messages.map(msg => (
                  <div key={msg.id} className={`chat-message ${msg.type === 'system' ? 'system' : ''}`}>
                    {msg.type === 'message' && (
                      <div className="message-author">{msg.author}</div>
                    )}
                    <div className="message-content">{msg.content}</div>
                    <div className="message-time">{msg.timestamp}</div>
                  </div>
                ))}
              </div>
              <div className="chat-input">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <button className="send-button" onClick={handleSendMessage}>
                  Send
                </button>
              </div>
            </>
          )}

          {activeTab === 'team' && (
            <div className="team-overview">
              <div className="overview-stats">
                <div className="stat-card">
                  <h3>5</h3>
                  <p>Team Members</p>
                </div>
                <div className="stat-card">
                  <h3>3</h3>
                  <p>Active Projects</p>
                </div>
                <div className="stat-card">
                  <h3>12</h3>
                  <p>Shared Scenarios</p>
                </div>
              </div>
              <div className="activity-feed">
                <h3>Recent Activity</h3>
                <div className="activity-item">
                  <div className="activity-avatar">SC</div>
                  <div className="activity-content">
                    <strong>Sarah Chen</strong> updated the climate projections
                    <span className="activity-time">2 hours ago</span>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-avatar">LW</div>
                  <div className="activity-content">
                    <strong>Lisa Wang</strong> shared a new scenario
                    <span className="activity-time">5 hours ago</span>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-avatar">MT</div>
                  <div className="activity-content">
                    <strong>Michael Torres</strong> commented on a simulation
                    <span className="activity-time">1 day ago</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CollaborationPage;

