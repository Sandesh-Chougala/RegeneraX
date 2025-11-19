import React, { useCallback, useRef } from 'react';
import Map, { MapRef, Marker, NavigationControl, FullscreenControl } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Layers, ZoomIn, ZoomOut } from 'lucide-react';
import '../styles/mapview.css';

// Note: Replace with your Mapbox token
// Get your free token at https://account.mapbox.com/access-tokens/
const MAPBOX_TOKEN = process.env.REACT_APP_MAPBOX_TOKEN || 'pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw';

interface MapViewProps {
  className?: string;
}

const MapView: React.FC<MapViewProps> = ({ className }) => {
  const mapRef = useRef<MapRef>(null);

  const [viewState, setViewState] = React.useState({
    longitude: -74.006,
    latitude: 40.7128,
    zoom: 12,
  });

  const handleZoomIn = useCallback(() => {
    mapRef.current?.zoomIn();
  }, []);

  const handleZoomOut = useCallback(() => {
    mapRef.current?.zoomOut();
  }, []);

  return (
    <div className="map-container">
      <Map
        ref={mapRef}
        {...viewState}
        onMove={(evt) => setViewState(evt.viewState)}
        style={{ width: '100%', height: '100%' }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        mapboxAccessToken={MAPBOX_TOKEN}
        attributionControl={false}
      >
        <NavigationControl position="top-right" />
        <FullscreenControl position="top-right" />
        
        {/* Sample markers */}
        <Marker longitude={-74.006} latitude={40.7128} color="#38bdf8">
          <div className="map-marker map-marker-cyan map-marker-pulse" />
        </Marker>
        <Marker longitude={-74.008} latitude={40.714} color="#38bdf8">
          <div className="map-marker map-marker-teal" />
        </Marker>

        {/* Map Controls */}
        <div className="map-controls">
          <button
            onClick={handleZoomIn}
            className="map-control-button"
            title="Zoom In"
          >
            <ZoomIn />
          </button>
          <button
            onClick={handleZoomOut}
            className="map-control-button"
            title="Zoom Out"
          >
            <ZoomOut />
          </button>
        </div>

        {/* Layer Toggle */}
        <div className="map-layer-control">
          <div className="map-layer-control-container">
            <button className="map-layer-button">
              <Layers />
              <span>Layers</span>
            </button>
          </div>
        </div>
      </Map>
    </div>
  );
};

export default MapView;
