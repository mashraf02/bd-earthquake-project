import React from 'react';

function Charts({ earthquakes }) {
    // Handle empty data
    if (!earthquakes || earthquakes.length === 0) {
        return (
            <div className="charts-view-bd">
                <h2>📈 Seismic Analysis & Statistics</h2>
                <p className="no-data">No earthquake data available. Please wait for data to load or adjust filters.</p>
            </div>
        );
    }

    // Group by year
    const byYear = {};
    earthquakes.forEach(e => {
        const year = e.date.split('-')[0];
        byYear[year] = (byYear[year] || 0) + 1;
    });

    // Group by region (extract first meaningful word)
    const byRegion = {};
    earthquakes.forEach(e => {
        const regionName = e.region.split('(')[0].trim().split(',')[0].trim();
        byRegion[regionName] = (byRegion[regionName] || 0) + 1;
    });

    // Magnitude categories
    const magnitudeRanges = {
        'Minor (4.0-4.9)': earthquakes.filter(e => e.magnitude >= 4.0 && e.magnitude < 5.0).length,
        'Light (5.0-5.4)': earthquakes.filter(e => e.magnitude >= 5.0 && e.magnitude < 5.5).length,
        'Moderate (5.5-5.9)': earthquakes.filter(e => e.magnitude >= 5.5 && e.magnitude < 6.0).length,
        'Strong (6.0+)': earthquakes.filter(e => e.magnitude >= 6.0).length,
    };

    // Safe calculations for max values
    const maxByYear = Math.max(...Object.values(byYear), 1);
    const maxByRegion = Math.max(...Object.values(byRegion), 1);

    return (
        <div className="charts-view-bd">
            <h2>📈 Seismic Analysis & Statistics</h2>
            <div className="charts-container">
                <div className="chart-bd">
                    <h3>🔴 Magnitude Distribution</h3>
                    <div className="chart-data">
                        {Object.entries(magnitudeRanges).map(([range, count]) => (
                            <div key={range} className="magnitude-bar">
                                <span>{range}</span>
                                <div className="bar">
                                    <div className="fill" style={{ width: `${earthquakes.length > 0 ? (count / earthquakes.length) * 100 : 0}%` }}></div>
                                </div>
                                <span className="count">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="chart-bd">
                    <h3>📅 Earthquakes by Year</h3>
                    <div className="chart-data">
                        {Object.entries(byYear).sort().slice(-8).map(([year, count]) => (
                            <div key={year} className="year-bar">
                                <span>{year}</span>
                                <div className="bar">
                                    <div className="fill" style={{ width: `${(count / maxByYear) * 100}%` }}></div>
                                </div>
                                <span className="count">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="chart-bd">
                    <h3>📍 Most Affected Regions</h3>
                    <div className="chart-data">
                        {Object.entries(byRegion).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([region, count]) => (
                            <div key={region} className="region-bar">
                                <span>{region}</span>
                                <div className="bar">
                                    <div className="fill" style={{ width: `${(count / maxByRegion) * 100}%` }}></div>
                                </div>
                                <span className="count">{count}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Charts;
