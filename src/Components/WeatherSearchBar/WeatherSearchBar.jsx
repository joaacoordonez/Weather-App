import React, { useState, useContext } from "react";
import { WeatherContext } from "../../Contexts/WeatherContext/WeatherContext";
import { UnitContext } from "../../Contexts/UnitContext/UnitContext";

const WeatherSearchBar = () => {
  const [city, setCity] = useState("");
  const { fetchWeather } = useContext(WeatherContext);
  const { unit } = useContext(UnitContext);

  const apiUnit = unit === "C" ? "metric" : "imperial";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city) fetchWeather(city, apiUnit);
  };

  return (
    <form className="weather-searchbar" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={e => setCity(e.target.value)}
      />
      <button type="submit">🔍</button>
    </form>
  );
};

export default WeatherSearchBar;