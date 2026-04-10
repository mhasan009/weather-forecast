import { createContext, useContext, useEffect, useState } from "react";
import { convertToFlag } from "../utils/helpers";
const WeatherContext = createContext();

export function WeatherProvider({ children }) {
  const [location, setLocation] = useState("");
  const [displayLocation, setDisplayLocation] = useState("");
  const [weather, setWeather] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("location") || "";
    setLocation(stored);
  }, []);

  // Fetch Weather
  useEffect(() => {
    async function fetchWeather() {
      if (location.length < 2) return setWeather({});

      try {
        setIsLoading(true);

        // 1. Geocoding
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${location}`,
        );

        const geoData = await geoRes.json();

        if (!geoData.results) throw new Error("Location not found");

        const { latitude, longitude, timezone, name, country_code } =
          geoData.results.at(0);

        setDisplayLocation(`${name} ${convertToFlag(country_code)}`);

        // 2. Weather
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&timezone=${timezone}&daily=weathercode,temperature_2m_max,temperature_2m_min`,
        );

        const weatherData = await weatherRes.json();

        setWeather(weatherData.daily);

        localStorage.setItem("location", location);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchWeather();
  }, [location]);

  return (
    <WeatherContext.Provider
      value={{ location, setLocation, displayLocation, weather, isLoading }}
    >
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  return useContext(WeatherContext);
}
