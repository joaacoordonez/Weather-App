import React, { useContext, useState } from "react";
import { WeatherContext } from "../../Contexts/WeatherContext/WeatherContext.js";
import { UnitContext } from "../../Contexts/UnitContext/UnitContext.js";

const WeatherDisplay = () => {
  const { weatherData, loading, error, fetchWeather } = useContext(WeatherContext);
  const { unit } = useContext(UnitContext);
  const [city, setCity] = useState("");

  const apiUnit = unit === "C" ? "metric" : "imperial";
  const tempSymbol = unit === "C" ? "°C" : "°F";
  const windUnit = unit === "C" ? "m/s" : "mph";

  const handleSearch = (e) => {
    e.preventDefault();
    if (city) {
      fetchWeather(city, apiUnit);
    }
  };

  // Chequeos seguros
  const hasWeather = weatherData?.weather?.[0];
  const hasMain = weatherData?.main;
  const hasWind = weatherData?.wind;
  const hasClouds = weatherData?.clouds;
  const hasSys = weatherData?.sys;
  const hasVisibility = typeof weatherData?.visibility === "number";

  // Error de ciudad no encontrada (API devuelve cod: "404")
  const notFound = weatherData && weatherData.cod === "404";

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
      {notFound && (
        <p>No se encontró la ciudad. Intenta con otro nombre.</p>
      )}

      {/* Mostrar datos solo si el fetch fue exitoso */}
      {weatherData && weatherData.cod === 200 && (
        <div>
          <h2>
            {weatherData.name}
            {hasSys?.country ? ` (${weatherData.sys.country})` : ""}
          </h2>
          <div>
            {hasWeather && (
              <img
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                alt={weatherData.weather[0].description}
                style={{ verticalAlign: "middle" }}
              />
            )}
            {hasMain && (
              <span style={{ fontSize: "2rem", fontWeight: "bold" }}>
                {Math.round(weatherData.main.temp)} {tempSymbol}
              </span>
            )}
          </div>
          {hasWeather && (
            <p style={{ textTransform: "capitalize" }}>
              {weatherData.weather[0].description}
            </p>
          )}
          {hasMain && (
            <>
              <p>
                <strong>Sensación térmica:</strong> {Math.round(weatherData.main.feels_like)} {tempSymbol}
              </p>
              <p>
                <strong>Mín:</strong> {Math.round(weatherData.main.temp_min)} {tempSymbol}{" "}
                <strong>Máx:</strong> {Math.round(weatherData.main.temp_max)} {tempSymbol}
              </p>
              <p>
                <strong>Humedad:</strong> {weatherData.main.humidity}%
              </p>
              <p>
                <strong>Presión:</strong> {weatherData.main.pressure} hPa
              </p>
            </>
          )}
          {hasWind && (
            <p>
              <strong>Viento:</strong> {weatherData.wind.speed} {windUnit} ({weatherData.wind.deg}°)
            </p>
          )}
          {hasClouds && (
            <p>
              <strong>Nubosidad:</strong> {weatherData.clouds.all}%
            </p>
          )}
          {hasVisibility && (
            <p>
              <strong>Visibilidad:</strong> {weatherData.visibility / 1000} km
            </p>
          )}
          {/* Opcional: muestra el JSON para depurar */}
          {/* <pre>{JSON.stringify(weatherData, null, 2)}</pre> */}
        </div>
      )}
    </div>
  );
};

export default WeatherDisplay;