import { WiHumidity } from "react-icons/wi";
import React from 'react'
import "./WeatherCard.css"
import ClearDay from "../../assets/icons/clear-day.svg";
import ClearNight from "../../assets/icons/clear-night.svg";
import Clouds from "../../assets/icons/cloudy.svg";
import Rain from "../../assets/icons/rain.svg";
import Thunderstorm from "../../assets/icons/thunderstorms-extreme.svg";
import Snow from "../../assets/icons/snow.svg";
import Mist from "../../assets/icons/mist.svg";
import Fog from "../../assets/icons/fog.svg";
import Drizzle from "../../assets/icons/drizzle.svg";
import Smoke from "../../assets/icons/smoke.svg";
import Haze from "../../assets/icons/haze.svg";
import Dust from "../../assets/icons/dust.svg";
import Tornado from "../../assets/icons/tornado.svg";


function WeatherCard({weather}){
  if(!weather) {
    return null;
  }

  const { name, main, weather: weatherInfo, wind } =weather;

  const weatherIcons = {
    Clear: ClearDay,
    Clouds: Clouds,
    Rain: Rain,
    Drizzle: Drizzle,
    Thunderstorm: Thunderstorm,
    Snow: Snow,
    Mist: Mist,
    Fog: Fog,
    Smoke: Smoke,
    Haze: Haze,
    Dust: Dust,
    Tornado: Tornado,
  };

  return(
        <div className="main-card">

          <div className="left">
            <h2>{name}</h2>
            <div className="temp-row">
              <img
              src={weatherIcons[weatherInfo[0].main] }
              alt={weatherInfo[0].description}
              />
              <h1>{Math.round(main.temp)}°</h1>
            </div>
            <p>{weatherInfo[0].description}</p>
          </div>

          <div className="right">
            <p> <i className="fa-solid fa-temperature-half" /> Feels like: {Math.round(main.feels_like)}°</p>
            <p> <i className="fa-solid fa-gauge" /> Pressure: {main.pressure} hPa </p>
            <p> <i className="fa-solid fa-wind" /> Wind: {Math.round(wind.speed)} m/s </p>
            <p> <i className="fa-solid fa-droplet" /> Humidity: {main.humidity}%</p>
          </div>
        </div>
  )
}


export default WeatherCard;