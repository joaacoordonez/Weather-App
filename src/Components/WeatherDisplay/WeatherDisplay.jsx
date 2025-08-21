import React, { useContext, useState } from "react";
import { WeatherContext } from "../../Contexts/WeatherContext/WeatherContext.js";
import { UnitContext } from "../../Contexts/UnitContext/UnitContext.js";

const WeatherDisplay = () => {
  const { weatherData, loading, error, fetchWeather } = useContext(WeatherContext);
  const { unit } = useContext(UnitContext);
  const [city, setCity] = useState("");

  const apiUnit = unit === "C" ? "metric" : "imperial";
  const tempSymbol = unit === "C" ? "°C" : "°F";

  const handleSearch = (e) => {
    e.preventDefault();
    if (city) {
      fetchWeather(city, apiUnit);
    }
  };

  return (
    <div>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={city}
          placeholder="Ciudad..."
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Consultar clima</button>
      </form>
      {loading && <p>Cargando...</p>}
      {error && <p>{error}</p>}
      {weatherData && (
        <div>
          <h2>{weatherData.name} ({weatherData.sys.country})</h2>
          <p>
            Temp: {Math.round(weatherData.main.temp)} {tempSymbol}
          </p>
          <p>
            {weatherData.weather[0].description}
          </p>
          <img
            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt={weatherData.weather[0].description}
          />
        </div>
      )}
    </div>
  );
};

export default WeatherDisplay;