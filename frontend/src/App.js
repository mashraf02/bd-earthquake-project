import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MapView from './components/MapView';
import Charts from './components/Charts';
import Filters from './components/Filters';
import { fetchEarthquakes } from './api';

function App() {
    const [earthquakes, setEarthquakes] = useState([]);
    const [filteredEarthquakes, setFilteredEarthquakes] = useState([]);

    useEffect(() => {
        fetchEarthquakes().then(data => {
            setEarthquakes(data);
            setFilteredEarthquakes(data);
        });
    }, []);

    const handleFilter = (filters) => {
        let filtered = earthquakes;

        if (filters.minMagnitude) {
            filtered = filtered.filter(e => e.magnitude >= parseFloat(filters.minMagnitude));
        }
        if (filters.maxMagnitude) {
            filtered = filtered.filter(e => e.magnitude <= parseFloat(filters.maxMagnitude));
        }
        if (filters.year) {
            filtered = filtered.filter(e => e.date.startsWith(filters.year));
        }
        if (filters.country) {
            filtered = filtered.filter(e => e.region.includes(filters.country));
        }

        setFilteredEarthquakes(filtered);
    };

    return (
        <div className="App">
            <Header />
            <Filters onFilter={handleFilter} />
            <div className="dashboard">
                <MapView earthquakes={filteredEarthquakes} />
                <Charts earthquakes={filteredEarthquakes} />
            </div>
        </div>
    );
}

export default App;
