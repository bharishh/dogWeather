import {useState} from 'react';


export function weatherAPI()
{
    const [weather, setWeather] = useState([]);
    const [forecast, setForecast] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchWeather = async (city) => {
        setLoading(true);
        setError(null);

        try{
            const geoCod = await fetch( `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=fr`);
            const geoData = await geoCod.json();

            if(!geoData.results) throw new Error("Ville introuve");

            const {latitude, longitude, name} = geoData.results[0];

            const meteoRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,weathercode&timezone=auto`);
            const meteoData = await meteoRes.json();

            setWeather({
                city : name,
                temp : meteoData.current_weather.temperature,
                code : meteoData.current_weather.weathercode,
            });

            setForecast(
                meteoData.daily.temperature_2m_max.slice(0,3)
            );
        }catch(err){
            setError("Erreur lors de la recuperation des donnee");
        }finally {
            setLoading(false);
        }
    };
    return {weather, forecast, fetchWeather, loading, error };
}