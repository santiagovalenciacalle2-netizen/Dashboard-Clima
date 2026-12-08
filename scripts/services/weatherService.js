
import {
    searchCities,
    getCurrentWeather
} from "../api/weatherApi.js";


// Buscar ciudades
export async function findCities(cityName) {

    const name = cityName.trim();

    if (name.length < 2) {

        throw new Error(
            "Escribe al menos 2 caracteres."
        );

    }

    return await searchCities(name);

}


// Consultar el clima de una ciudad
export async function loadCityWeather(city, unit = "celsius") {

    return await getCurrentWeather(
        city.latitude,
        city.longitude,
        unit
    );

}
