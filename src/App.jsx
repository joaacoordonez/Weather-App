import React from "react";
import { ThemeProvider } from "./Contexts/ThemeContext/ThemeProvider";
import { UnitProvider } from "./Contexts/UnitContext/UnitProvider";
import { WeatherProvider } from "./Contexts/WeatherContext/WeatherProvider";
import WeatherApp from "./Components/WeatherApp/WeatherApp";
import "./styles/WeatherApp.css";

function App() {
  return (
    <ThemeProvider>
      <UnitProvider>
        <WeatherProvider>
          <WeatherApp />
        </WeatherProvider>
      </UnitProvider>
    </ThemeProvider>
  );
}

export default App;