const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const fetchEarthquakes = async () => {
    try {
        const response = await fetch(`${API_URL}/api/earthquakes`);
        const data = await response.json();
        return data.earthquakes || [];
    } catch (error) {
        console.error('Error fetching earthquakes:', error);
        return [];
    }
};

export const filterEarthquakes = async (filters) => {
    try {
        const params = new URLSearchParams();
        if (filters.minMagnitude) params.append('min_magnitude', filters.minMagnitude);
        if (filters.maxMagnitude) params.append('max_magnitude', filters.maxMagnitude);
        if (filters.year) params.append('year', filters.year);
        if (filters.country) params.append('country', filters.country);

        const response = await fetch(`${API_URL}/api/earthquakes/filter?${params}`);
        const data = await response.json();
        return data.data || [];
    } catch (error) {
        console.error('Error filtering earthquakes:', error);
        return [];
    }
};
