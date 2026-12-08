
import {
    searchCities,
    getCurrentWeather
} from "../api/weatherApi.js";

// Buscar ciudades y comprobar que existan resultados
export async function findCities(cityName) {

    const name = cityName.trim();

    if (name.length < 2) {
        throw new Error("Escribe al menos 2 caracteres.");
    }

    const cities = await searchCities(name);

    return cities;
}

// Obtener el clima de una ciudad seleccionada
export async function loadCityWeather(city, unit = "celsius") {

    const weather = await getCurrentWeather(
        city.latitude,
        city.longitude,
        unit
    );

    return weather;
}
