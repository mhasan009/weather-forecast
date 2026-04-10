import { useWeather } from "../context/WeatherContext";

export default function Input() {
  const { location, setLocation } = useWeather();

  return (
    <div>
      <input
        type="text"
        placeholder="Search from location..."
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
    </div>
  );
}
