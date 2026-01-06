
export default function Forecast({forecast}) {
    return (
        <div>
            <h2>Prevision sur 3 jours</h2>
            {forecast.map((temp, i)=>(
                <div key={1}>
                    <p>{Math.round(temp)}°C</p>
                </div>
            ))}
        </div>
    )
}