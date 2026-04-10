import Input from "./components/Input";
import Weather from "./components/Weather";
import { useWeather, WeatherProvider } from "./context/WeatherContext";

function AppContent() {
  const { isLoading, weather } = useWeather();

  return (
    <div className="app">
      <h1>Classy Weather</h1>
      <Input />

      {isLoading && <p className="loader">Loading...</p>}

      {weather.weathercode && <Weather />}
    </div>
  );
}

function App() {
  return (
    <WeatherProvider>
      <AppContent />
    </WeatherProvider>
  );
}

export default App;
