import React, { useContext } from "react";
import { WeatherContext } from "../../Contexts/WeatherContext/WeatherContext";

const WeatherForecastDaily = () => {
  const { forecastData } = useContext(WeatherContext);

  if (!forecastData || !forecastData.list) return null;

  // Agrupamos por día
  const daysMap = {};
  forecastData.list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const day = date.toLocaleDateString(undefined, { weekday: "short" });
    if (!daysMap[day]) daysMap[day] = [];
    daysMap[day].push(item);
  });

  const days = Object.entries(daysMap).slice(0, 5); // 5 días

  return (
    <div className="card weather-daily">
      <div className="daily-list">
        {days.map(([day, items], idx) => {
          const tempAvg = Math.round(
            items.reduce((sum, i) => sum + i.main.temp, 0) / items.length
          );
          const icon = items[0].weather[0].icon;
          return (
            <div key={idx} className="daily-item">
              <div>{day}</div>
              <img
                src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                alt={items[0].weather[0].description}
                style={{ width: 40 }}
              />
              <div>{tempAvg}°</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WeatherForecastDaily;    