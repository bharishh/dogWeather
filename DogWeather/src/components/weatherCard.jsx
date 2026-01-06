
import {weatherCodes} from "../utils/weatherCodes.js";

export default function WeatherCard({weather}) {
    if (!weather) return null;
    return (
        <div>
            <h2>{weather.city}</h2>
            <p>{Math.round(weather.temp)}°C</p>
            <p>{weatherCodes[weather.code] || "Météo inconnue"}</p>
        </div>
    );
}