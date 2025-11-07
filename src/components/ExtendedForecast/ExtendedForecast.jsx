import React from "react";
import "./ExtendedForecast.css";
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

function ExtendedForecast({ forecast }) {
  if (!forecast || forecast.length === 0){ 
    return <p>no data</p>; 
  }

  const daily = forecast.filter((_, index) => index % 8 === 0).slice(0, 5);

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

  console.log("forecast data : ", forecast);

  return (
    <div className="extended-forecast">
      <h2 className="title" >Extended Forecast</h2>
      <div className="forecast-grid">
        {daily.map((day, index) => {
          const date = new Date(day.dt * 1000).toLocaleDateString("en-US", {
            weekday: "short",
          });

          return (
            <div key={index} className="forecast-card">
              <img
                src={weatherIcons[day.weather[0].main] || Clouds }
                alt={day.weather[0].description}
                className="forecast-icon"
              />
              <p className="temp">
                {Math.round(day.main.temp_max)}° / {Math.round(day.main.temp_min)}°
              </p>
              <p className="day">{date}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ExtendedForecast;