import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './App.css';

// Fix for default icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons
const startIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const endIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

function App() {
  // Delhi coordinates
  const [position] = useState([28.6139, 77.2090]); // Delhi center
  const [startPoint] = useState([28.6358, 77.2245]); // Connaught Place
  const [endPoint] = useState([28.6881, 77.2120]); // Delhi University
  
  const [routes] = useState([
    { 
      id: 1, 
      name: '🚶 Walking', 
      time: '35 min', 
      carbon: '0g CO₂', 
      color: '#22c55e',
      coordinates: [
        [28.6358, 77.2245],
        [28.6400, 77.2300],
        [28.6500, 77.2200],
        [28.6600, 77.2150],
        [28.6881, 77.2120]
      ]
    },
    { 
      id: 2, 
      name: '🚇 Metro', 
      time: '25 min', 
      carbon: '45g CO₂', 
      color: '#eab308',
      coordinates: [
        [28.6358, 77.2245],
        [28.6420, 77.2280],
        [28.6550, 77.2180],
        [28.6881, 77.2120]
      ]
    },
    { 
      id: 3, 
      name: '🚌 Bus', 
      time: '40 min', 
      carbon: '89g CO₂', 
      color: '#3b82f6',
      coordinates: [
        [28.6358, 77.2245],
        [28.6450, 77.2250],
        [28.6650, 77.2170],
        [28.6881, 77.2120]
      ]
    },
    { 
      id: 4, 
      name: '🚗 Car', 
      time: '20 min', 
      carbon: '192g CO₂', 
      color: '#ef4444',
      coordinates: [
        [28.6358, 77.2245],
        [28.6881, 77.2120]
      ]
    },
  ]);

  const [selectedRoute, setSelectedRoute] = useState(1);
  const [selectedCoordinates, setSelectedCoordinates] = useState(routes[0].coordinates);

  // Update route line when route changes
  useEffect(() => {
    const route = routes.find(r => r.id === selectedRoute);
    if (route) {
      setSelectedCoordinates(route.coordinates);
    }
  }, [selectedRoute, routes]);

  return (
    <div className="app-container">
      {/* Map Section */}
      <div className="map-section">
        <MapContainer 
          center={position} 
          zoom={13} 
          style={{ height: '100%', width: '100%' }}
          scrollWheelZoom={true}
        >
          {/* MapStack Tile Layer - FREE & NO TOKEN NEEDED */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by <a href="https://www.mapstack.com/">MapStack</a>'
            url="https://tiles.mapstack.com/styles/v1/styles/streets-v2/{z}/{x}/{y}.png"
            maxZoom={19}
          />
          
          {/* Alternative FREE tile layers (if MapStack doesn't work) */}
          {/* 
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          */}

          {/* Start Marker */}
          <Marker position={startPoint} icon={startIcon}>
            <Popup>
              <div className="popup-content">
                <h3>🏁 Start Point</h3>
                <p><strong>Connaught Place, Delhi</strong></p>
                <p>Lat: {startPoint[0].toFixed(4)}</p>
                <p>Lng: {startPoint[1].toFixed(4)}</p>
              </div>
            </Popup>
          </Marker>

          {/* End Marker */}
          <Marker position={endPoint} icon={endIcon}>
            <Popup>
              <div className="popup-content">
                <h3>🎯 Destination</h3>
                <p><strong>Delhi University</strong></p>
                <p>Lat: {endPoint[0].toFixed(4)}</p>
                <p>Lng: {endPoint[1].toFixed(4)}</p>
              </div>
            </Popup>
          </Marker>

          {/* Route Line */}
          <Polyline
            pathOptions={{ 
              color: routes.find(r => r.id === selectedRoute)?.color || '#22c55e',
              weight: 5,
              opacity: 0.8
            }}
            positions={selectedCoordinates}
          />
        </MapContainer>
      </div>

      {/* Side Panel */}
      <div className="side-panel">
        <div className="panel-header">
          <h1 className="app-title">🌿 EcoRoute</h1>
          <p className="app-subtitle">Carbon-Optimized Travel Planner</p>
        </div>

        <div className="panel-section">
          <h3 className="section-title">📍 Route Details</h3>
          <div className="location-card">
            <div className="location-item">
              <div className="location-marker start"></div>
              <div>
                <div className="location-name">Connaught Place, Delhi</div>
                <div className="location-coords">28.6358, 77.2245</div>
              </div>
            </div>
            <div className="location-item">
              <div className="location-marker end"></div>
              <div>
                <div className="location-name">Delhi University</div>
                <div className="location-coords">28.6881, 77.2120</div>
              </div>
            </div>
          </div>
        </div>

        <div className="panel-section">
          <h3 className="section-title">🚗 Available Routes</h3>
          <div className="routes-list">
            {routes.map(route => (
              <div
                key={route.id}
                className={`route-card ${selectedRoute === route.id ? 'selected' : ''}`}
                style={{ borderColor: route.color }}
                onClick={() => setSelectedRoute(route.id)}
              >
                <div className="route-header">
                  <div className="route-info">
                    <span className="route-icon">{route.name.split(' ')[0]}</span>
                    <div>
                      <div className="route-name">{route.name}</div>
                      <div className="route-time">{route.time}</div>
                    </div>
                  </div>
                  <div className="route-carbon">
                    <div className="carbon-value" style={{ color: route.color }}>
                      {route.carbon}
                    </div>
                    <div className="carbon-label">CO₂ emissions</div>
                  </div>
                </div>
                {selectedRoute === route.id && route.id === 1 && (
                  <div className="eco-badge">
                    ✅ Most Eco-Friendly Choice
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {selectedRoute && (
          <div className="panel-section">
            <div className="impact-card">
              <h4 className="impact-title">🌍 Environmental Impact</h4>
              <div className="impact-details">
                <div className="impact-item">
                  <span className="impact-label">Carbon Saved vs Car:</span>
                  <span className="impact-value">192g</span>
                </div>
                <div className="impact-item">
                  <span className="impact-label">Equivalent to:</span>
                  <span className="impact-value">23 smartphone charges</span>
                </div>
                <div className="impact-item">
                  <span className="impact-label">Tree equivalent:</span>
                  <span className="impact-value">0.5 trees planted</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <button className="action-button">
          🚀 Plan This Eco-Friendly Route
        </button>
      </div>
    </div>
  );
}

export default App;