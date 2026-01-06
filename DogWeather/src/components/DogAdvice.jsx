import { getDogAdvice } from "../utils/dogAdvice";

export default function DogAdvice({ weather }) {
    if (!weather) return null;
    return (
        <p>
            {getDogAdvice(weather.temp, weather.code)}
        </p>
    );
}
