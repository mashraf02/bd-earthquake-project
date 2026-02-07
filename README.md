# Earthquake Data Visualization Project

A full-stack application for analyzing and visualizing earthquake data using FastAPI backend and React frontend.

## Project Structure

```
bd-earthquake-project/
├── backend/                    # FastAPI backend
│   ├── app/
│   │   ├── main.py             # Entry point for API
│   │   ├── routes.py           # API endpoints
│   │   ├── utils.py            # Data processing functions
│   │   └── config.py           # Configuration settings
│   ├── data/
│   │   └── earthquakes.json    # Earthquake dataset
│   ├── requirements.txt        # Python dependencies
│   └── Dockerfile
│
├── frontend/                    # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── api.js
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── MapView.js
│   │   │   ├── Charts.js
│   │   │   └── Filters.js
│   │   ├── styles/
│   │   │   └── main.css
│   │   └── utils/
│   ├── package.json
│   └── Dockerfile
│
├── README.md
├── .gitignore
└── docker-compose.yml
```

## Getting Started

### Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the server:
   ```bash
   python -m uvicorn app.main:app --reload
   ```

   The API will be available at `http://localhost:8000`

### Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The frontend will be available at `http://localhost:3000`

## API Endpoints

### Get All Earthquakes
```
GET /api/earthquakes
```

### Filter Earthquakes
```
GET /api/earthquakes/filter?min_magnitude=5.0&max_magnitude=7.0&year=2023&country=Japan
```

Query Parameters:
- `min_magnitude`: Minimum magnitude threshold
- `max_magnitude`: Maximum magnitude threshold
- `year`: Specific year to filter
- `country`: Country name to filter

## Docker Deployment

To run both services with Docker Compose:

```bash
docker-compose up --build
```

## Features

- Real-time earthquake data visualization
- Interactive map view with Leaflet
- Statistical charts and analysis
- Advanced filtering by magnitude, year, and country
- Responsive design for mobile and desktop

## Tech Stack

**Backend:**
- FastAPI
- Uvicorn
- Pandas
- Python 3.11

**Frontend:**
- React 18
- Leaflet Maps
- Recharts
- Tailwind CSS

## License

MIT License

## Contributing

Feel free to submit issues and enhancement requests!
