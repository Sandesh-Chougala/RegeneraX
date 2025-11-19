import React from 'react';
import MapView from './MapView';
import '../styles/pages.css';

const MapViewPage: React.FC = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">Map View</h1>
        <p className="page-subtitle">Interactive urban planning map with layered data overlays</p>
      </div>
      <div className="page-content-full">
        <MapView />
      </div>
    </div>
  );
};

export default MapViewPage;

