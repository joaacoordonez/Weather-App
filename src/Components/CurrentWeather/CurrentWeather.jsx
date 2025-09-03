import React, { useContext } from "react";
import { WeatherContext } from "../../Contexts/WeatherContext/WeatherContext";
import { UnitContext } from "../../Contexts/UnitContext/UnitContext";

const WeatherCurrent = () => {
  const { weatherData } = useContext(WeatherContext);
  const { unit } = useContext(UnitContext);

  if (!weatherData || weatherData.cod !== 200) return null;

  const tempSymbol = unit === "C" ? "°C" : "°F";
  const windUnit = unit === "C" ? "m/s" : "mph";

  return (
    <div className="card weather-current">
      <div className="current-temp">{Math.round(weatherData.main.temp)}{tempSymbol}</div>
      <div className="current-info">
        <div>
          <span className="current-city">{weatherData.name}</span>
          <span className="current-time">{new Date(weatherData.dt * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
        </div>
        <div className="current-weather">
          <img
            src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
            alt={weatherData.weather[0].description}
          />
          <span>{weatherData.weather[0].main}</span>
        </div>
      </div>
      <div className="current-details">
        <span>Feel like: {Math.round(weatherData.main.feels_like)}{tempSymbol}</span>
        <span>Wind: {weatherData.wind.speed} {windUnit}</span>
      </div>
      <div className="current-minmax">
        <span>{Math.round(weatherData.main.temp_min)} to {Math.round(weatherData.main.temp_max)}{tempSymbol}</span>
      </div>
    </div>
  );
};

export default WeatherCurrent;