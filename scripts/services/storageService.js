
const STORAGE_KEY = "dashboardWeatherHistory";

const MAX_HISTORY = 5;


// =====================================
// 1. RECUPERAR HISTORIAL
// =====================================

export function getCityHistory() {

    try {

        const savedHistory =
            localStorage.getItem(STORAGE_KEY);

        if (!savedHistory) {
            return [];
        }

        const history = JSON.parse(savedHistory);

        if (!Array.isArray(history)) {
            return [];
        }

        return history;

    } catch (error) {

        console.error(
            "Error al recuperar el historial:",
            error
        );

        return [];

    }

}


// =====================================
// 2. GUARDAR CIUDAD
// =====================================

export function saveCityToHistory(city) {

    try {

        let history = getCityHistory();

        // Evitar duplicados por coordenadas
        history = history.filter(item =>
            item.latitude !== city.latitude ||
            item.longitude !== city.longitude
        );

        // Agregar ciudad reciente
        history.unshift({

            name: city.name,

            country: city.country || "",

            admin1: city.admin1 || "",

            latitude: city.latitude,

            longitude: city.longitude

        });

        // Limitar a cinco ciudades
        history = history.slice(0, MAX_HISTORY);

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(history)
        );

        return history;

    } catch (error) {

        console.error(
            "Error al guardar el historial:",
            error
        );

        return getCityHistory();

    }

}


// =====================================
// 3. ELIMINAR CIUDAD
// =====================================

export function deleteCityFromHistory(latitude, longitude) {

    try {

        const history = getCityHistory();

        const updatedHistory = history.filter(city =>
            city.latitude !== latitude ||
            city.longitude !== longitude
        );

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updatedHistory)
        );

        return updatedHistory;

    } catch (error) {

        console.error(
            "Error al eliminar la ciudad:",
            error
        );

        return getCityHistory();

    }

}
