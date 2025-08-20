import { useEffect, useState } from 'react';

function App() {
  const [weather, setWeather] = useState(null);
  const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

  useEffect(() => {
    const fetchWeather = async () => {
      const ciudad = 'Buenos Aires';
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;

      try {
        const response = await fetch(url);
        const data = await response.json();
        setWeather(data);
      } catch (error) {
        console.error('Error al obtener el clima:', error);
      }
    };

    fetchWeather();
  }, [apiKey]);

  return (
    <div>
      <h1>Clima</h1>
      {weather ? (
        <div>
          <p>Ciudad: {weather.name}</p>
          <p>Temperatura: {weather.main.temp} °C</p>
          <p>Descripción: {weather.weather[0].description}</p>
        </div>
      ) : (
        <p>Cargando...</p>
      )}
    </div>
  );
}

export default App;
