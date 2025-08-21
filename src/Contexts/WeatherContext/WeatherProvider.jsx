import React, { useState } from "react";
import { WeatherContext } from "./WeatherContext";
import axios from "axios";

export const WeatherProvider = ({ children }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async (city, unit = "metric") => {
    setLoading(true);
    setError("");
    try {
      const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${unit}`
      );
      setWeatherData(response.data);
    } catch {
      setError("No se pudo obtener el clima");
    } finally {
      setLoading(false);
    }
  };

  return (
    <WeatherContext.Provider value={{ weatherData, loading, error, fetchWeather }}>
      {children}
    </WeatherContext.Provider>
  );
};