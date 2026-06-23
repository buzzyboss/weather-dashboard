import { useState } from "react";
import "./App.css";

const API_KEY = "79c91766e8d091202e174fef6fb8ceac";

function getWeatherIcon(condition) {
  const c = condition?.toLowerCase() || "";
  if (c.includes("clear")) return "☀️";
  if (c.includes("cloud")) return "☁️";
  if (c.includes("rain")) return "🌧️";
  if (c.includes("thunder")) return "⛈️";
  if (c.includes("snow")) return "❄️";
  if (c.includes("mist") || c.includes("fog")) return "🌫️";
  return "🌤️";
}

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) throw new Error("City not found. Please check the spelling.");
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">Weather Dashboard</h1>
        <p className="subtitle">Search any city worldwide</p>
      </header>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKey}
          className="input"
        />
        <button onClick={fetchWeather} className="btn">
          Search
        </button>
      </div>

      {loading && <p className="status">Fetching weather...</p>}
      {error && <p className="status error">{error}</p>}

      {weather && (
        <div className="card">
          <div className="card-top">
            <div>
              <h2 className="city-name">
                {weather.name}, {weather.sys.country}
              </h2>
              <p className="condition">{weather.weather[0].description}</p>
            </div>
            <span className="weather-icon">
              {getWeatherIcon(weather.weather[0].main)}
            </span>
          </div>

          <div className="temp-display">
            {Math.round(weather.main.temp)}°C
          </div>

          <div className="stats-grid">
            <div className="stat">
              <span className="stat-label">Feels Like</span>
              <span className="stat-value">{Math.round(weather.main.feels_like)}°C</span>
            </div>
            <div className="stat">
              <span className="stat-label">Humidity</span>
              <span className="stat-value">{weather.main.humidity}%</span>
            </div>
            <div className="stat">
              <span className="stat-label">Wind Speed</span>
              <span className="stat-value">{weather.wind.speed} m/s</span>
            </div>
            <div className="stat">
              <span className="stat-label">Visibility</span>
              <span className="stat-value">
                {weather.visibility ? (weather.visibility / 1000).toFixed(1) + " km" : "N/A"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}