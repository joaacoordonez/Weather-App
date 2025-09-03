import React, { useContext } from "react";
import WeatherSearchBar from "../WeatherSearchBar/WeatherSearchBar";
import WeatherCurrent from "../CurrentWeather/CurrentWeather";
import HourlyForecast from "../HourlyForecast/HourlyForecast";
import WeatherForecastDaily from "../WeatherForecastDaily/WeatherForecastDaily";
import WeatherOtherCities from "../WeatherOtherCities/WeatherOtherCities";
import UnitSwitch from "../UnitSwitch/UnitSwitch";
import { WeatherContext } from "../../Contexts/WeatherContext/WeatherContext";

const WeatherApp = () => {
  const { error, loading } = useContext(WeatherContext);

  return (
    <div className="weather-app">
      <header className="weather-header">
        <WeatherSearchBar />
        <UnitSwitch />
      </header>
      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <main className="weather-main">
        <WeatherCurrent />
        <HourlyForecast />
      </main>
      <section className="weather-bottom">
        <WeatherOtherCities />
        <WeatherForecastDaily />
      </section>
    </div>
  );
};

export default WeatherApp;