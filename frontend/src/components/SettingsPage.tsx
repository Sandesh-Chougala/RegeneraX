import React, { useState } from 'react';
import { Bell, User, Palette, Globe, Shield, Download, Upload } from 'lucide-react';
import '../styles/pages.css';

const SettingsPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState('profile');
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: false,
  });
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');

  const settingsSections = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'language', label: 'Language', icon: Globe },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'data', label: 'Data & Export', icon: Download },
  ];

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">Manage your account and application preferences</p>
      </div>

      <div className="settings-layout">
        <div className="settings-sidebar">
          {settingsSections.map(section => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                className={`settings-nav-item ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => setActiveSection(section.id)}
              >
                <Icon />
                <span>{section.label}</span>
              </button>
            );
          })}
        </div>

        <div className="settings-content">
          {activeSection === 'profile' && (
            <div className="settings-section">
              <h2>Profile Settings</h2>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" defaultValue="Urban Planner" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" defaultValue="planner@regenerax.io" />
              </div>
              <div className="form-group">
                <label>Organization</label>
                <input type="text" defaultValue="RegeneraX Urban Planning" />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select defaultValue="planner">
                  <option value="planner">Urban Planner</option>
                  <option value="analyst">Data Analyst</option>
                  <option value="admin">Administrator</option>
                </select>
              </div>
              <button className="primary-button">Save Changes</button>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div className="settings-section">
              <h2>Notification Preferences</h2>
              <div className="toggle-group">
                <div className="toggle-item">
                  <div>
                    <label>Email Notifications</label>
                    <p>Receive updates via email</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notifications.email}
                      onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })}
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
                <div className="toggle-item">
                  <div>
                    <label>Push Notifications</label>
                    <p>Get real-time alerts in browser</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notifications.push}
                      onChange={(e) => setNotifications({ ...notifications, push: e.target.checked })}
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
                <div className="toggle-item">
                  <div>
                    <label>SMS Notifications</label>
                    <p>Receive critical alerts via SMS</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notifications.sms}
                      onChange={(e) => setNotifications({ ...notifications, sms: e.target.checked })}
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'appearance' && (
            <div className="settings-section">
              <h2>Appearance</h2>
              <div className="form-group">
                <label>Theme</label>
                <div className="radio-group">
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="theme"
                      value="light"
                      checked={theme === 'light'}
                      onChange={(e) => setTheme(e.target.value)}
                    />
                    <span>Light</span>
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="theme"
                      value="dark"
                      checked={theme === 'dark'}
                      onChange={(e) => setTheme(e.target.value)}
                    />
                    <span>Dark</span>
                  </label>
                  <label className="radio-option">
                    <input
                      type="radio"
                      name="theme"
                      value="auto"
                      checked={theme === 'auto'}
                      onChange={(e) => setTheme(e.target.value)}
                    />
                    <span>Auto</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'language' && (
            <div className="settings-section">
              <h2>Language & Region</h2>
              <div className="form-group">
                <label>Language</label>
                <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
              <div className="form-group">
                <label>Date Format</label>
                <select defaultValue="mm/dd/yyyy">
                  <option value="mm/dd/yyyy">MM/DD/YYYY</option>
                  <option value="dd/mm/yyyy">DD/MM/YYYY</option>
                  <option value="yyyy-mm-dd">YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          )}

          {activeSection === 'security' && (
            <div className="settings-section">
              <h2>Security</h2>
              <div className="form-group">
                <label>Current Password</label>
                <input type="password" />
              </div>
              <div className="form-group">
                <label>New Password</label>
                <input type="password" />
              </div>
              <div className="form-group">
                <label>Confirm New Password</label>
                <input type="password" />
              </div>
              <button className="primary-button">Update Password</button>
              <div className="security-section">
                <h3>Two-Factor Authentication</h3>
                <p>Add an extra layer of security to your account</p>
                <button className="secondary-button">Enable 2FA</button>
              </div>
            </div>
          )}

          {activeSection === 'data' && (
            <div className="settings-section">
              <h2>Data & Export</h2>
              <div className="data-actions">
                <div className="data-action-card">
                  <Download />
                  <h3>Export Data</h3>
                  <p>Download your scenarios and data in various formats</p>
                  <button className="secondary-button">Export All Data</button>
                </div>
                <div className="data-action-card">
                  <Upload />
                  <h3>Import Data</h3>
                  <p>Upload scenarios and configurations from files</p>
                  <button className="secondary-button">Import Data</button>
                </div>
              </div>
              <div className="danger-zone">
                <h3>Danger Zone</h3>
                <p>Permanently delete your account and all associated data</p>
                <button className="danger-button">Delete Account</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;

