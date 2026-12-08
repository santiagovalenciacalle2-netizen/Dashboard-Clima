
import { API_CONFIG } from "../config.js";

// Buscar ciudades por su nombre
export async function searchCities(cityName) {

    const parameters = new URLSearchParams({
        name: cityName,
        count: 10,
        language: "es"
    });

    const url = `${API_CONFIG.GEOCODING_URL}?${parameters}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Error al buscar la ciudad");
    }

    const data = await response.json();

    return data.results || [];
}

// Consultar el clima actual de una ciudad
export async function getCurrentWeather(latitude, longitude, unit = "celsius") {

    const parameters = new URLSearchParams({
        latitude: latitude,
        longitude: longitude,
        current: "temperature_2m,weather_code,wind_speed_10m",
        temperature_unit: unit,
        wind_speed_unit: "kmh",
        timezone: "auto"
    });

    const url = `${API_CONFIG.WEATHER_URL}?${parameters}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Error al consultar el clima");
    }

    const data = await response.json();

    return data;
}