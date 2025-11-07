import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const BASE_URL_WEATHER = "https://api.openweathermap.org/data/2.5/";
const BASE_URL = "https://api.openweathermap.org/data/2.5/";


export const getWeatherByCity = async (city) => {
  try {
    const response = await axios.get(`${BASE_URL_WEATHER}weather`, {
      params: {
        q: city,
        units: "metric",
        appid: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching weather data:", error.response?.data || error);
    throw error;
  }
};

export const getForecastByCity = async (city) => {
  try {
    const response = await axios.get(`${BASE_URL}forecast`, {
      params: {
        q: city,
        units: "metric",
        appid: API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching forecast data:", error.response?.data || error);
    throw error;
  }
};
