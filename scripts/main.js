
import {
    findCities,
    loadCityWeather
} from "./services/weatherService.js";

import {
    showMessage,
    renderCityResults,
    clearCityResults,
    setLoading,
    renderWeather
} from "./ui/renderUI.js";

import {
    getWeatherDescription
} from "./utils/weatherUtils.js";

import {
    DEFAULT_UNIT
} from "./config.js";


// Elementos del formulario
const searchForm = document.getElementById("search-form");

const cityInput = document.getElementById("city-input");


// Unidad de temperatura actual
let currentUnit = DEFAULT_UNIT;


// Evento para buscar una ciudad
searchForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const cityName = cityInput.value.trim();

    if (cityName.length < 2) {

        clearCityResults();

        showMessage(
            "Escribe al menos 2 caracteres.",
            "error"
        );

        return;
    }

    try {

        setLoading(true);

        clearCityResults();

        showMessage("Buscando ciudades...", "info");

        const cities = await findCities(cityName);

        if (cities.length === 0) {

            showMessage(
                "No se encontraron ciudades con ese nombre.",
                "error"
            );

            return;
        }

        showMessage(
            "Selecciona la ciudad que deseas consultar.",
            "success"
        );

        renderCityResults(cities, selectCity);

    } catch (error) {

        showMessage(
            error.message || "No fue posible buscar la ciudad.",
            "error"
        );

    } finally {

        setLoading(false);

    }

});


// Consultar el clima de la ciudad seleccionada
async function selectCity(city) {

    try {

        setLoading(true);

        clearCityResults();

        showMessage("Consultando el clima...", "info");

        const weather = await loadCityWeather(
            city,
            currentUnit
        );

        const description = getWeatherDescription(
            weather.current.weather_code
        );

        renderWeather(
            city,
            weather,
            description,
            currentUnit
        );

        showMessage(
            "Clima actualizado correctamente.",
            "success"
        );

    } catch (error) {

        showMessage(
            error.message || "No fue posible obtener el clima.",
            "error"
        );

    } finally {

        setLoading(false);

    }

}

console.log("Dashboard de Clima iniciado correctamente");
