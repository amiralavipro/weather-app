import { useState } from "react";
import React from 'react'
import Header from "./components/Header/Header";
import WeatherCard from "./components/WeatherCard/WeatherCard";
import { getWeatherByCity } from "./services/weatherApi";
import { getForecastByCity } from "./services/weatherApi";
import "./App.css"
import ExtendedForecast from "./components/ExtendedForecast/ExtendedForecast";

function App() {

  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("");
  const [forecast, setForecast] = useState([]);

  const handleSearch = async (city) => {
    try {
      const data = await getWeatherByCity(city);
      console.log("DATA:", data);
      setWeather(data);
      
      const forecastData = await getForecastByCity(city);
      setForecast(forecastData);

    } catch (error) {
      console.error("خطا در گرفتن اطلاعات:", error);
    }
  };

  return (
    <div>
      <Header onSearch={handleSearch} />
      <WeatherCard weather={weather} />

      {forecast && forecast.list && (

        <ExtendedForecast forecast={forecast.list} />

      ) }


    </div>
  );
}

export default App;