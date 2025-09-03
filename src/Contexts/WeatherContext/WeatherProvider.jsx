import React, { useState } from "react";
import { WeatherContext } from "./WeatherContext";
import axios from "axios";

export const WeatherProvider = ({ children }) => {
  const [weatherData, setWeatherData] = useState(null); // Clima actual
  const [forecastData, setForecastData] = useState(null); // Pronóstico
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Consulta clima actual y pronóstico de 5 días
  const fetchWeather = async (city, unit = "metric") => {
    setLoading(true);
    setError("");
    try {
      const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
      // Clima actual
      const weatherRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${unit}`
      );
      setWeatherData(weatherRes.data);

      // Pronóstico
      const forecastRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=${unit}`
      );
      setForecastData(forecastRes.data);
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
        setWeatherData(err.response.data);
        setForecastData(null);
      } else {
        setError("No se pudo obtener el clima");
        setWeatherData(null);
        setForecastData(null);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <WeatherContext.Provider value={{
      weatherData,
      forecastData,
      loading,
      error,
      fetchWeather
    }}>
      {children}
    </WeatherContext.Provider>
  );
};