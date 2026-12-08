
import { API_CONFIG } from "../config.js";

// Buscar ciudades mediante la API de geocodificación
export async function searchCities(cityName) {
    const params = new URLSearchParams({
        name: cityName,
        count: "10",
        language: "es",
        format: "json"
    });

    const response = await fetch(
        `${API_CONFIG.GEOCODING_URL}?${params}`
    );

    if (!response.ok) {
        throw new Error("Error al buscar ciudades");
    }

    const data = await response.json();

    return data.results || [];
}

// Consultar el clima actual de una ciudad
export async function getCurrentWeather(
    latitude,
    longitude,
    unit = "celsius"
) {
    const params = new URLSearchParams({
        latitude: latitude,
        longitude: longitude,
        current: "temperature_2m,weather_code,wind_speed_10m",
        temperature_unit: unit,
        wind_speed_unit: "kmh",
        timezone: "auto"
    });

    const response = await fetch(
        `${API_CONFIG.WEATHER_URL}?${params}`
    );

    if (!response.ok) {
        throw new Error("Error al consultar el clima");
    }

    return await response.json();
}
