
import {
    findCities,
    loadCityWeather
} from "./services/weatherService.js";

import {
    getCityHistory,
    saveCityToHistory,
    deleteCityFromHistory
} from "./services/storageService.js";

import {
    showMessage,
    renderCityResults,
    clearCityResults,
    setLoading,
    renderWeather,
    renderHistory
} from "./ui/renderUI.js";

import {
    getWeatherDescription
} from "./utils/weatherUtils.js";

import {
    DEFAULT_UNIT
} from "./config.js";

// =====================================
// 1. ELEMENTOS Y VARIABLES
// =====================================

const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");

let currentUnit = DEFAULT_UNIT;
let selectedCity = null;
let isLoading = false;


// =====================================
// 2. CONTROL DEL ESTADO DE CARGA
// =====================================

function updateLoading(state) {
    isLoading = state;
    setLoading(state);
}


// =====================================
// 3. MOSTRAR HISTORIAL
// =====================================

function updateHistory() {

    renderHistory(
        getCityHistory(),
        selectCity,
        removeHistoryCity
    );

}


// =====================================
// 4. BUSCAR CIUDADES
// =====================================

searchForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (isLoading) return;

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

        updateLoading(true);

        clearCityResults();

        showMessage("Buscando ciudades...", "info");

        const cities = await findCities(cityName);

        if (cities.length === 0) {

            showMessage(
                "No se encontraron ciudades.",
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
            error.message || "Error al buscar ciudades.",
            "error"
        );

    } finally {

        updateLoading(false);

    }

});


// =====================================
// 5. CONSULTAR CLIMA
// =====================================

async function selectCity(city) {

    if (isLoading) return;

    try {

        updateLoading(true);

        clearCityResults();

        showMessage("Consultando el clima...", "info");

        const weather = await loadCityWeather(
            city,
            currentUnit
        );

        const description = getWeatherDescription(
            weather.current.weather_code
        );

        selectedCity = city;

        renderWeather(
            city,
            weather,
            description,
            currentUnit
        );

        saveCityToHistory(city);

        updateHistory();

        showMessage(
            "Clima actualizado correctamente.",
            "success"
        );

    } catch (error) {

        showMessage(
            error.message || "No fue posible consultar el clima.",
            "error"
        );

    } finally {

        updateLoading(false);

    }

}


// =====================================
// 6. CAMBIAR CELSIUS Y FAHRENHEIT
// =====================================

async function changeTemperatureUnit(unit) {

    if (isLoading || currentUnit === unit) return;

    currentUnit = unit;

    updateUnitButtons();

    if (selectedCity) {
        await selectCity(selectedCity);
    }

}


// =====================================
// 7. ACTUALIZAR BOTONES
// =====================================

function updateUnitButtons() {

    const celsiusButton =
        document.getElementById("celsius-button");

    const fahrenheitButton =
        document.getElementById("fahrenheit-button");

    celsiusButton.classList.toggle(
        "active",
        currentUnit === "celsius"
    );

    fahrenheitButton.classList.toggle(
        "active",
        currentUnit === "fahrenheit"
    );

}


// =====================================
// 8. EVENTOS DE LOS BOTONES
// =====================================

document.getElementById("celsius-button")
    .addEventListener("click", () => {
        changeTemperatureUnit("celsius");
    });

document.getElementById("fahrenheit-button")
    .addEventListener("click", () => {
        changeTemperatureUnit("fahrenheit");
    });


// =====================================
// 9. ELIMINAR CIUDADES DEL HISTORIAL
// =====================================

function removeHistoryCity(city) {

    deleteCityFromHistory(
        city.latitude,
        city.longitude
    );

    updateHistory();

    showMessage(
        `${city.name} fue eliminada del historial.`,
        "success"
    );

}


// =====================================
// 10. INICIAR APLICACIÓN
// =====================================

function initializeDashboard() {

    updateUnitButtons();

    updateHistory();

    console.log(
        "Dashboard de Clima iniciado correctamente"
    );

}

initializeDashboard();
