"""
API routes for earthquake endpoints
"""

from fastapi import APIRouter, Query
from app.utils import load_earthquakes, filter_earthquakes

router = APIRouter()


@router.get("/api/earthquakes")
def get_all_earthquakes():
    """Get all earthquakes"""
    data = load_earthquakes()
    # Extract earthquakes array if it's a dict with earthquakes key
    earthquakes = data.get("earthquakes", []) if isinstance(data, dict) else data
    return {"earthquakes": earthquakes}


@router.get("/api/earthquakes/filter")
def filter_by_criteria(
    min_magnitude: float = Query(None, description="Minimum magnitude"),
    max_magnitude: float = Query(None, description="Maximum magnitude"),
    year: int = Query(None, description="Filter by year"),
    country: str = Query(None, description="Filter by country"),
):
    """Filter earthquakes by multiple criteria"""
    data = load_earthquakes()
    earthquakes = data.get("earthquakes", []) if isinstance(data, dict) else data
    filtered = filter_earthquakes(
        earthquakes,
        min_magnitude=min_magnitude,
        max_magnitude=max_magnitude,
        year=year,
        country=country,
    )
    return {"earthquakes": filtered}
