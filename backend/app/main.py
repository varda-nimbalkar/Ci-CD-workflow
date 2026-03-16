from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

cities = {
    "paris": {"country": "France", "population": "2.1M"},
    "tokyo": {"country": "Japan", "population": "14M"},
    "mumbai": {"country": "India", "population": "20M"}
}

@app.get("/city/{name}")
def get_city(name: str):
    return cities.get(name.lower(), {"error": "City not found"})