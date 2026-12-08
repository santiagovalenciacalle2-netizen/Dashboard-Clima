import {
    getTemperatureCategory
} from "../utils/weatherUtils.js";

const cityResults = document.getElementById("city-results");
const statusMessage = document.getElementById("status-message");

// Mostrar mensajes en pantalla
export function showMessage(message, type = "info") {

    statusMessage.textContent = message;

    statusMessage.className = type;
}

// Mostrar las ciudades encontradas
export function renderCityResults(cities, onSelect) {

    cityResults.innerHTML = "";

    if (cities.length === 0) {
        showMessage("No se encontraron ciudades.", "error");
        return;
    }

    const title = document.createElement("h3");

    title.textContent = "Selecciona una ciudad:";

    cityResults.appendChild(title);

    cities.forEach(city => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "city-result";

        const region = city.admin1 || "Región no disponible";
        const country = city.country || "País no disponible";

        button.textContent =
            `${city.name} - ${region}, ${country}`;

        button.addEventListener("click", () => {
            onSelect(city);
        });

        cityResults.appendChild(button);

    });
}

// Limpiar los resultados anteriores
export function clearCityResults() {

    cityResults.innerHTML = "";
}

// Controlar el estado del botón
export function setLoading(isLoading) {

    const button = document.getElementById("search-button");

    button.disabled = isLoading;

    button.textContent = isLoading ? "Buscando..." : "Buscar";
}


// Mostrar la información del clima en la tarjeta
export function renderWeather(city, weather, description, unit) {

    const current = weather.current;

// Obtener la temperatura actual en Celsius
const temperatureCelsius = current.temperature_2m;

// Identificar el rango de temperatura
const temperatureCategory =
    getTemperatureCategory(temperatureCelsius);

// Obtener la tarjeta del clima
const weatherCard = document.getElementById("weather-card");

// Eliminar las clases anteriores
weatherCard.classList.remove(
    "cold",
    "mild",
    "warm",
    "hot"
);

// Aplicar la nueva clase
weatherCard.classList.add(temperatureCategory);

    const symbol = unit === "celsius" ? "°C" : "°F";

    const region = city.admin1 || "";
    const country = city.country || "";

    document.getElementById("city-name").textContent =
        city.name;

    document.getElementById("city-location").textContent =
        `${region}${region ? ", " : ""}${country}`;

    document.getElementById("temperature").textContent =
        `${current.temperature_2m} ${symbol}`;

    document.getElementById("weather-description").textContent =
        description;

    document.getElementById("wind-speed").textContent =
        `Viento: ${current.wind_speed_10m} km/h`;

    document.getElementById("measurement-time").textContent =
        `Hora de medición: ${current.time}`;
}
