// ────────────────────────────── CONSTANTS ──────────────────────────────
// API key and base URL for OpenWeatherMap API
var API_KEY = "268b9500d22b0fff89e0cc9445dabd17";
var BASE_URL = "https://api.openweathermap.org/data/2.5/weather";
var COUNTRY_CODE = "IN"; // Default country code
// ────────────────────────────── DOM ELEMENTS ──────────────────────────────
// Input fields and buttons
var cityInput = document.getElementById("cityInput");
var searchBtn = document.getElementById("searchBtn");
var statusEl = document.getElementById("status");
var cardEl = document.getElementById("weather-card");
// Weather display elements
var wCity = document.getElementById("wCity");
var wCountry = document.getElementById("wCountry");
var wIcon = document.getElementById("wIcon");
var wDesc = document.getElementById("wDesc");
var wTemp = document.getElementById("wTemp");
var wFeels = document.getElementById("wFeels");
var wHumidity = document.getElementById("wHumidity");
var wWind = document.getElementById("wWind");
var wPressure = document.getElementById("wPressure");
var wVisibility = document.getElementById("wVisibility");
var wClouds = document.getElementById("wClouds");
var wMinMax = document.getElementById("wMinMax");
// ────────────────────────────── UTILITY FUNCTIONS ──────────────────────────────
// Convert Kelvin to Celsius
var toCelsius = function (kelvin) {
    return (kelvin - 273.15).toFixed(1);
};
// Update status message
var setStatus = function (msg, type) {
    if (type === void 0) { type = ""; }
    statusEl.textContent = msg;
    statusEl.className = type; // optional class for styling (e.g., error, loading)
};
// Show or hide weather card
var toggleCard = function (visible) {
    cardEl.style.display = visible ? "block" : "none";
};
// ────────────────────────────── RENDER WEATHER ──────────────────────────────
function renderWeather(data) {
    var cond = data.weather[0]; // First weather condition
    // Update city and country
    wCity.textContent = data.name;
    wCountry.textContent = data.sys.country;
    // Update weather icon and description
    wIcon.src = "https://openweathermap.org/img/wn/".concat(cond.icon, "@2x.png");
    wIcon.alt = cond.description;
    wDesc.textContent = cond.description;
    // Update temperature and feels like
    wTemp.textContent = toCelsius(data.main.temp);
    wFeels.textContent = "".concat(toCelsius(data.main.feels_like), " \u00B0C");
    // Update additional stats
    wHumidity.textContent = "".concat(data.main.humidity, " %");
    wWind.textContent = "".concat((data.wind.speed * 3.6).toFixed(1), " km/h");
    wPressure.textContent = "".concat(data.main.pressure, " hPa");
    wVisibility.textContent = "".concat((data.visibility / 1000).toFixed(1), " km");
    wClouds.textContent = "".concat(data.clouds.all, " %");
    wMinMax.textContent = "".concat(toCelsius(data.main.temp_min), "\u00B0 / ").concat(toCelsius(data.main.temp_max), "\u00B0");
    toggleCard(true); // show card after rendering
}
// ────────────────────────────── FETCH WEATHER ──────────────────────────────
function fetchWeather(city) {
    if (!city.trim()) {
        setStatus("Enter city name", "error");
        return;
    }
    setStatus("Loading...", "loading");
    toggleCard(false); // hide card while loading
    // Construct API URL
    var url = BASE_URL + "?q=" + encodeURIComponent(city) + "," + COUNTRY_CODE + "&appid=" + API_KEY;
    fetch(url)
        .then(function (res) {
        if (!res.ok) {
            setStatus("City not found", "error");
            return null;
        }
        return res.json();
    })
        .then(function (data) {
        if (!data)
            return;
        setStatus(""); // clear status
        renderWeather(data); // render the weather data
    })
        .catch(function (err) {
        console.error(err);
        setStatus("Network error", "error");
    });
}
// ────────────────────────────── EVENT LISTENERS ──────────────────────────────
// Search button click
searchBtn.addEventListener("click", function () {
    fetchWeather(cityInput.value);
});
// Enter key press on input
cityInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        fetchWeather(cityInput.value);
    }
});
// Initial weather load
fetchWeather("Mumbai");
