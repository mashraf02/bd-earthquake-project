import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

function MapView({ earthquakes }) {
    const mapRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const avgMagnitude = earthquakes.length > 0
        ? (earthquakes.reduce((sum, e) => sum + e.magnitude, 0) / earthquakes.length).toFixed(2)
        : 0;

    const maxMagnitude = earthquakes.length > 0
        ? Math.max(...earthquakes.map(e => e.magnitude)).toFixed(2)
        : 0;

    useEffect(() => {
        if (!mapRef.current) return;

        // Initialize map centered on Bangladesh
        if (!mapInstanceRef.current) {
            mapInstanceRef.current = L.map(mapRef.current).setView([23.6850, 90.3563], 7);

            // Add tile layer
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors',
                maxZoom: 19,
            }).addTo(mapInstanceRef.current);
        }

        const map = mapInstanceRef.current;

        // Clear old markers
        map.eachLayer((layer) => {
            if (layer instanceof L.Marker) {
                map.removeLayer(layer);
            }
        });

        // Add earthquake markers
        earthquakes.forEach((quake) => {
            // Coordinate map for Bangladesh regions
            const coordMap = {
                'Sylhet': [24.8949, 91.8687],
                'Chittagong': [22.3569, 91.7832],
                'Dhaka': [23.8103, 90.4125],
                'Khulna': [22.8456, 89.5403],
                'Rangpur': [25.7439, 89.2752],
                'Chandpur': [22.2521, 91.6974],
                'Narsingdi': [23.916, 90.716],
                'Sarankhola': [22.6500, 89.3500],
                'Maheshkhali': [21.6500, 91.9167]
            };

            // Extract first region name
            const region = quake.region.split('(')[0].trim().split(',')[0].trim();
            const coords = coordMap[region] || [23.6850, 90.3563];

            const magnitude = quake.magnitude;
            const markerColor = magnitude >= 6.0 ? 'red' : magnitude >= 5.5 ? 'orange' : magnitude >= 5.0 ? 'gold' : 'blue';
            const markerSize = Math.max(20, magnitude * 5);

            const iconHtml = `
                <div style="
                    width: ${markerSize}px;
                    height: ${markerSize}px;
                    background-color: ${markerColor};
                    border: 2px solid white;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: bold;
                    color: white;
                    font-size: 12px;
                    opacity: 0.8;
                    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                ">
                    ${magnitude.toFixed(1)}
                </div>
            `;

            const customIcon = L.divIcon({
                html: iconHtml,
                iconSize: [markerSize, markerSize],
                className: 'earthquake-marker',
            });

            L.marker(coords, { icon: customIcon })
                .bindPopup(`
                    <strong>${quake.region}</strong><br/>
                    Date: ${quake.date}<br/>
                    Magnitude: ${quake.magnitude}<br/>
                    Impact: ${quake.impact}
                `)
                .addTo(map);
        });
    }, [earthquakes]);

    return (
        <div className="map-view-bd">
            <h2>🗺️ Bangladesh Seismic Map</h2>
            <div className="map-container" ref={mapRef} style={{ height: '400px' }}>
            </div>
            <div className="map-stats">
                <div className="stat-card">
                    <h4>📊 Total Events</h4>
                    <p className="stat-value">{earthquakes.length}</p>
                </div>
                <div className="stat-card">
                    <h4>📈 Avg Magnitude</h4>
                    <p className="stat-value">{avgMagnitude}</p>
                </div>
                <div className="stat-card">
                    <h4>🔴 Max Magnitude</h4>
                    <p className="stat-value">{maxMagnitude}</p>
                </div>
            </div>
        </div>
    );
}

export default MapView;
