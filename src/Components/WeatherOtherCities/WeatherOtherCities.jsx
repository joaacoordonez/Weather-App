import React, { useEffect, useState } from "react";
import axios from "axios";
import { UnitContext } from "../../Contexts/UnitContext/UnitContext";
import { useContext } from "react";

const cities = [
  { name: "New York", country: "US" },
  { name: "Dublin", country: "US" },
  { name: "Rawson", country: "AR" }
];

const WeatherOtherCities = () => {
  const { unit } = useContext(UnitContext);
  const [weatherList, setWeatherList] = useState([]);

  useEffect(() => {
    const fetchCities = async () => {
      const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
      const apiUnit = unit === "C" ? "metric" : "imperial";
      const promises = cities.map(
        ({ name }) =>
          axios.get(
            `https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=${API_KEY}&units=${apiUnit}`
          )
      );
      const results = await Promise.all(promises);
      setWeatherList(results.map((r) => r.data));
    };
    fetchCities();
  }, [unit]);

  return (
    <div className="card weather-other-cities">
      <h3>Other large cities</h3>
      <div className="other-cities-list">
        {weatherList.map((city, idx) => (
          <div key={idx} className="other-city">
            <span className="other-city-country">{city.sys.country}</span>
            <span className="other-city-name">{city.name}</span>
            <img
              src={`https://openweathermap.org/img/wn/${city.weather[0].icon}@2x.png`}
              alt={city.weather[0].description}
              style={{ width: 30 }}
            />
            <span>{Math.round(city.main.temp)}°</span>
            <span>{city.weather[0].main}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherOtherCities;