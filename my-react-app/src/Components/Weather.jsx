import { useState, useEffect } from "react";

function Weather() {

    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        async function fetchWeather() {

            try {
                const response = await fetch(
                    "https://api.open-meteo.com/v1/forecast?latitude=27.7172&longitude=85.3240&current=temperature_2m,relative_humidity_2m,wind_speed_10m"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch weather");
                }

                const data = await response.json();

                setWeather(data.current);

            } catch (err) {
                setError(err.message);

            } finally {
                setLoading(false);
            }
        }

        fetchWeather();

    }, []);

    if (loading) {
        return <h2>Loading weather...</h2>;
    }

    if (error) {
        return <h2>Error: {error}</h2>;
    }

    return (
        <div>
            <h1>Kathmandu Weather</h1>

            <h2>Temperature: {weather.temperature_2m} °C</h2>

            <h2>Humidity: {weather.relative_humidity_2m}%</h2>

            <h2>Wind Speed: {weather.wind_speed_10m} km/h</h2>
        </div>
    );
}

export default Weather;