import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import DogAdvice from "./components/DogAdvice";
import Forecast from "./components/Forecast";
import { weatherAPI } from "./hooks/weatherAPI.js";

export default function App() {
    const { weather, forecast, fetchWeather, loading, error } = weatherAPI();

    return (
        <div>
            <div>

                <SearchBar onSearch={fetchWeather} />

                {loading && <p>Chargement...</p>}
                {error && <p>{error}</p>}

                {!weather && !loading && !error && (
                    <p>Entrez une ville pour voir la météo 🌤️</p>
                )}

                {weather && (
                    <>
                        <WeatherCard weather={weather} />
                        <DogAdvice weather={weather} />
                        {forecast.length > 0 && <Forecast forecast={forecast} />}
                    </>
                )}

            </div>
        </div>
    );
}
