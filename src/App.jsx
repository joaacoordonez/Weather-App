import React, { useContext } from "react";
import { ThemeContext } from "./Contexts/ThemeContext/ThemeContext.js";
import {ThemeProvider } from "./Contexts/ThemeContext/ThemeProvider.jsx"
import { UnitProvider } from "./Contexts/UnitContext/UnitProvider.jsx";
import { WeatherProvider } from "./Contexts/WeatherContext/WeatherProvider.jsx";
import ThemeSwitch from "./Components/ThemeSwitch/ThemeSwitch.jsx";
import UnitSwitch from "./Components/UnitSwitch/UnitSwitch.jsx";
import WeatherDisplay from "./Components/WeatherDisplay/WeatherDisplay.jsx";

// Estilos simples para modo claro/oscuro
const AppContent = () => {
  const { theme } = useContext(ThemeContext);

  const appStyle = {
    background: theme === "light" ? "#f3f3f3" : "#222",
    color: theme === "light" ? "#222" : "#f3f3f3",
    minHeight: "100vh",
    padding: "2rem"
  };

  return (
    <div style={appStyle}>
      <h1>Weather App</h1>
      <ThemeSwitch />
      <UnitSwitch />
      <WeatherDisplay />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <UnitProvider>
        <WeatherProvider>
          <AppContent />
        </WeatherProvider>
      </UnitProvider>
    </ThemeProvider>
  );
}

export default App;