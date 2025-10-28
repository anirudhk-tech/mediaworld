import requests
import json
BASE = "https://wikimedia.org/api/rest_v1"
HEADERS = {
    "User-Agent": "AniMediaWorld/1.0 (contact: youremail@example.com)",
    "Accept": "application/json",
}

def get_top_pages_in_world_by_date(year: str, month: str, day: str):
    countries = ["US", "FR"]
    data = {}

    def build_request_url(country: str) -> str:
        REQUEST_URL = f"{BASE}/metrics/pageviews/top-per-country/{country}/all-access/{year}/{month}/{day}"
        return { "country": country, "url": REQUEST_URL }
    
    request_pairs = [build_request_url(country) for country in countries]

    for pair in request_pairs:
        response = requests.get(pair["url"], headers=HEADERS, timeout=15)

        if response.status_code == 200:
            result = response.json()

            for item in result.get("items", []):
                data[pair["country"]] = item.get("articles", [])[:10]

        else:
            print(f"Failed to retrieve data for {pair['url']}: {response.status_code}")

    return data