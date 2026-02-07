import React, { useState } from 'react';

function Filters({ onFilter }) {
    const [filters, setFilters] = useState({
        minMagnitude: '',
        maxMagnitude: '',
        year: '',
        country: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onFilter(filters);
    };

    const handleReset = () => {
        setFilters({
            minMagnitude: '',
            maxMagnitude: '',
            year: '',
            country: '',
        });
        onFilter({
            minMagnitude: '',
            maxMagnitude: '',
            year: '',
            country: '',
        });
    };

    return (
        <div className="filters-bd">
            <h3>Filter Earthquake Data</h3>
            <form onSubmit={handleSubmit}>
                <div className="filter-group">
                    <label>🔴 Minimum Magnitude:</label>
                    <input
                        type="number"
                        step="0.1"
                        name="minMagnitude"
                        value={filters.minMagnitude}
                        onChange={handleChange}
                        placeholder="e.g., 4.5"
                    />
                </div>

                <div className="filter-group">
                    <label>🟡 Maximum Magnitude:</label>
                    <input
                        type="number"
                        step="0.1"
                        name="maxMagnitude"
                        value={filters.maxMagnitude}
                        onChange={handleChange}
                        placeholder="e.g., 6.5"
                    />
                </div>

                <div className="filter-group">
                    <label>📅 Year:</label>
                    <input
                        type="number"
                        name="year"
                        value={filters.year}
                        onChange={handleChange}
                        placeholder="e.g., 2023"
                        min="1988"
                        max="2026"
                    />
                </div>

                <div className="filter-group">
                    <label>📍 Bangladesh Region:</label>
                    <select name="country" value={filters.country} onChange={handleChange}>
                        <option value="">All Regions</option>
                        <option value="Sylhet">Sylhet</option>
                        <option value="Chittagong">Chittagong</option>
                        <option value="Dhaka">Dhaka</option>
                        <option value="Khulna">Khulna</option>
                        <option value="Rangpur">Rangpur</option>
                        <option value="Chandpur">Chandpur</option>
                    </select>
                </div>

                <button type="submit">🔍 Apply Filters</button>
                <button type="button" className="reset-btn" onClick={handleReset}>↺ Reset</button>
            </form>
        </div>
    );
}

export default Filters;
