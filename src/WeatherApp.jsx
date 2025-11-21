import { useState } from "react";
import "./WeatherApp.css";

export const WeatherApp = () => {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const apiKey = "";

  const url = "https://api.openweathermap.org/data/2.5/weather";

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeatherData();
  };

  const fetchWeatherData = async () => {
    try {
      const response = await fetch(`${url}?q=${city}&appid=${apiKey}&lang=es`);
      const data = await response.json();
      setWeatherData(data);
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };

  const handleCityChange = (e) => {
    setCity(e.target.value);
  };
  const difKelvinACelsius = (gradosKelvin) => {
    return gradosKelvin - 273.15;
  };
  return (
    <>
      <div className="container">
        <h1>Aplicacion de Clima</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            id="ciudad"
            placeholder="Ingrese una ciudad"
            value={city}
            onChange={handleCityChange}
          />
          <button type="submit">Buscar</button>
        </form>
        {weatherData && weatherData.main ? (
          <div className="weather-info">
            <h2>Clima en {weatherData.name}</h2>
            <p>
              Temperatura:{" "}
              {Math.floor(difKelvinACelsius(weatherData.main.temp).toFixed(2))}{" "}
              °C
            </p>
            <p>
              La condicion meteorologica actual es:{" "}
              {weatherData.weather[0].description}
            </p>
            <img
              src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}.png`}
              alt={weatherData.weather[0].description}
            />
          </div>
        ) : null}
      </div>
    </>
  );
};
