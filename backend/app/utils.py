"""
Utility functions for data processing and filtering
"""

import json
import os
from pathlib import Path


def load_earthquakes():
    """Load earthquake data from JSON file"""
    data_path = Path(__file__).parent.parent / "data" / "earthquakes.json"

    if not data_path.exists():
        return []

    with open(data_path, "r") as f:
        return json.load(f)


def filter_earthquakes(
    data, min_magnitude=None, max_magnitude=None, year=None, country=None
):
    """
    Filter earthquake data based on criteria

    Args:
        data: List of earthquake dictionaries
        min_magnitude: Minimum magnitude threshold
        max_magnitude: Maximum magnitude threshold
        year: Specific year to filter
        country: Country to filter by

    Returns:
        Filtered list of earthquakes
    """
    filtered = data

    if min_magnitude is not None:
        filtered = [e for e in filtered if e.get("magnitude", 0) >= min_magnitude]

    if max_magnitude is not None:
        filtered = [e for e in filtered if e.get("magnitude", 0) <= max_magnitude]

    if year is not None:
        year_str = str(year)
        filtered = [e for e in filtered if e.get("date", "").startswith(year_str)]

    if country is not None:
        filtered = [
            e for e in filtered if country.lower() in e.get("region", "").lower()
        ]

    return filtered
