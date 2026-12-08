
import { API_CONFIG } from "./config.js";

import {
    searchCities,
    getCurrentWeather
} from "./api/weatherApi.js";

console.log("Dashboard de Clima iniciado");

console.log("Configuración:", API_CONFIG);

// Función para probar la API
async function testWeatherAPI() {

    try {

        console.log("Buscando la ciudad Armenia...");

        const cities = await searchCities("Armenia");

        console.log("Resultados encontrados:", cities);

        if (cities.length === 0) {
            console.log("No se encontraron ciudades");
            return;
        }

        const city = cities[0];

        console.log("Ciudad seleccionada:", city.name);

        const weather = await getCurrentWeather(
            city.latitude,
            city.longitude
        );

        console.log("Información del clima:", weather);

    } catch (error) {

        console.error("Ocurrió un error:", error.message);

    }

}

testWeatherAPI();