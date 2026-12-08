
import {
    getTemperatureCategory
} from "../utils/weatherUtils.js";


// =====================================
// 1. ELEMENTOS DE LA INTERFAZ
// =====================================

const cityResults = document.getElementById("city-results");

const statusMessage = document.getElementById("status-message");


// =====================================
// 2. MOSTRAR MENSAJES
// =====================================

export function showMessage(message, type = "info") {

    statusMessage.textContent = message;

    statusMessage.className = type;

}


// =====================================
// 3. MOSTRAR RESULTADOS DE CIUDADES
// =====================================

export function renderCityResults(cities, onSelect) {

    cityResults.innerHTML = "";

    if (cities.length === 0) {

        showMessage(
            "No se encontraron ciudades.",
            "error"
        );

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


// =====================================
// 4. LIMPIAR RESULTADOS
// =====================================

export function clearCityResults() {

    cityResults.innerHTML = "";

}


// =====================================
// 5. CONTROLAR CARGA
// =====================================

export function setLoading(isLoading) {

    const button = document.getElementById("search-button");

    button.disabled = isLoading;

    button.textContent = isLoading
        ? "Buscando..."
        : "Buscar";

}


// =====================================
// 6. MOSTRAR INFORMACIÓN DEL CLIMA
// =====================================

export function renderWeather(city, weather, description, unit) {

    const current = weather.current;

    // Convertir Fahrenheit a Celsius para clasificar
    const temperatureCelsius = unit === "fahrenheit"
        ? (current.temperature_2m - 32) * 5 / 9
        : current.temperature_2m;

    // Determinar categoría
    const temperatureCategory =
        getTemperatureCategory(temperatureCelsius);

    // Seleccionar tarjeta
    const weatherCard =
        document.getElementById("weather-card");

    // Eliminar colores anteriores
    weatherCard.classList.remove(
        "cold",
        "mild",
        "warm",
        "hot"
    );

    // Aplicar nuevo color
    weatherCard.classList.add(temperatureCategory);

    // Unidad
    const symbol = unit === "celsius" ? "°C" : "°F";

    // Ubicación
    const region = city.admin1 || "";

    const country = city.country || "";

    // Mostrar datos
    document.getElementById("city-name").textContent =
        city.name;

    document.getElementById("city-location").textContent =
        `${region}${region ? ", " : ""}${country}`;

    document.getElementById("temperature").textContent =
        `${Number(current.temperature_2m).toFixed(1)} ${symbol}`;

    document.getElementById("weather-description").textContent =
        description;

    document.getElementById("wind-speed").textContent =
        `Viento: ${current.wind_speed_10m} km/h`;

    // Formatear hora local recibida de la API
    const localDate = new Date(current.time);

    const formattedTime = Number.isNaN(localDate.getTime())
        ? current.time
        : localDate.toLocaleString("es-CO", {
            dateStyle: "short",
            timeStyle: "short"
        });

    document.getElementById("measurement-time").textContent =
        `Hora local: ${formattedTime}`;

}


// =====================================
// 7. MOSTRAR HISTORIAL
// =====================================

export function renderHistory(history, onSelect, onDelete) {

    const historyList =
        document.getElementById("history-list");

    historyList.innerHTML = "";

    if (history.length === 0) {

        const message = document.createElement("li");

        message.textContent =
            "Todavía no hay búsquedas.";

        historyList.appendChild(message);

        return;
    }

    history.forEach(city => {

        const item = document.createElement("li");

        item.className = "history-item";

        const cityButton = document.createElement("button");

        cityButton.type = "button";

        cityButton.className = "history-city";

        cityButton.textContent =
            `${city.name}, ${city.country}`;

        cityButton.addEventListener("click", () => {
            onSelect(city);
        });

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.className = "delete-history";

        deleteButton.textContent = "Eliminar";

        deleteButton.addEventListener("click", () => {
            onDelete(city);
        });

        item.appendChild(cityButton);

        item.appendChild(deleteButton);

        historyList.appendChild(item);

    });

}
