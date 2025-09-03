import React, { useContext } from "react";
import { WeatherContext } from "../../Contexts/WeatherContext/WeatherContext";

const WeatherForecastHourly = () => {
  const { forecastData } = useContext(WeatherContext);

  if (!forecastData || !forecastData.list) return null;

  // Tomamos las primeras 8 (24 horas, cada 3h)
  const hours = forecastData.list.slice(0, 8);

  return (
    <div className="card weather-hourly">
      <div className="hourly-list">
        {hours.map((h) => (
          <div key={h.dt} className="hourly-item">
            <div>{new Date(h.dt * 1000).getHours()}:00</div>
            <img
              src={`https://openweathermap.org/img/wn/${h.weather[0].icon}@2x.png`}
              alt={h.weather[0].description}
              style={{ width: 40 }}
            />
            <div>{Math.round(h.main.temp)}°</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherForecastHourly;