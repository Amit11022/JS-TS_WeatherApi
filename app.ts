// ────────────────────────────── CONSTANTS ──────────────────────────────
// API key and base URL for OpenWeatherMap API
const API_KEY: string = "268b9500d22b0fff89e0cc9445dabd17";
const BASE_URL: string = "https://api.openweathermap.org/data/2.5/weather";
const COUNTRY_CODE: string = "IN"; // Default country code

// ────────────────────────────── INTERFACES ──────────────────────────────
// Type definitions for weather API response
interface WeatherMain {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  humidity: number;
}

interface WeatherCondition {
  description: string;
  icon: string;
}

interface WindData {
  speed: number;
}

interface SysData {
  country: string;
}

interface CloudData {
  all: number;
}

// Full response from OpenWeatherMap
interface WeatherResponse {
  name: string;
  main: WeatherMain;
  weather: WeatherCondition[];
  wind: WindData;
  sys: SysData;
  clouds: CloudData;
  visibility: number;
}

// ────────────────────────────── DOM ELEMENTS ──────────────────────────────
// Input fields and buttons
const cityInput = document.getElementById("cityInput") as HTMLInputElement;
const searchBtn = document.getElementById("searchBtn") as HTMLButtonElement;
const statusEl = document.getElementById("status") as HTMLElement;
const cardEl = document.getElementById("weather-card") as HTMLElement;

// Weather display elements
const wCity = document.getElementById("wCity") as HTMLElement;
const wCountry = document.getElementById("wCountry") as HTMLElement;
const wIcon = document.getElementById("wIcon") as HTMLImageElement;
const wDesc = document.getElementById("wDesc") as HTMLElement;
const wTemp = document.getElementById("wTemp") as HTMLElement;
const wFeels = document.getElementById("wFeels") as HTMLElement;
const wHumidity = document.getElementById("wHumidity") as HTMLElement;
const wWind = document.getElementById("wWind") as HTMLElement;
const wPressure = document.getElementById("wPressure") as HTMLElement;
const wVisibility = document.getElementById("wVisibility") as HTMLElement;
const wClouds = document.getElementById("wClouds") as HTMLElement;
const wMinMax = document.getElementById("wMinMax") as HTMLElement;

// ────────────────────────────── UTILITY FUNCTIONS ──────────────────────────────
// Convert Kelvin to Celsius
const toCelsius = (kelvin: number): string =>
  (kelvin - 273.15).toFixed(1);


// Update status message
const setStatus = (msg: string, type: string = ""): void => {
  statusEl.textContent = msg;
  statusEl.className = type; // optional class for styling (e.g., error, loading)
};

// Show or hide weather card
const toggleCard = (visible: boolean): void => {
  cardEl.style.display = visible ? "block" : "none";
};

// ────────────────────────────── RENDER WEATHER ──────────────────────────────
function renderWeather(data: WeatherResponse): void {
  const cond = data.weather[0]; // First weather condition

  // Update city and country
  wCity.textContent = data.name;
  wCountry.textContent = data.sys.country;

  // Update weather icon and description
  wIcon.src = `https://openweathermap.org/img/wn/${cond.icon}@2x.png`;
  wIcon.alt = cond.description;
  wDesc.textContent = cond.description;

  // Update temperature and feels like
  wTemp.textContent = toCelsius(data.main.temp);
  wFeels.textContent = `${toCelsius(data.main.feels_like)} °C`;

  // Update additional stats
  wHumidity.textContent = `${data.main.humidity} %`;
  wWind.textContent = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;
  wPressure.textContent = `${data.main.pressure} hPa`;
  wVisibility.textContent = `${(data.visibility / 1000).toFixed(1)} km`;
  wClouds.textContent = `${data.clouds.all} %`;
  wMinMax.textContent = `${toCelsius(data.main.temp_min)}° / ${toCelsius(data.main.temp_max)}°`;

  toggleCard(true); // show card after rendering
}

// ────────────────────────────── FETCH WEATHER ──────────────────────────────
function fetchWeather(city: string): void {
  if (!city.trim()) {
    setStatus("Enter city name", "error");
    return;
  }

  setStatus("Loading...", "loading");
  toggleCard(false); // hide card while loading

  // Construct API URL
  const url = BASE_URL + "?q=" + encodeURIComponent(city) + "," + COUNTRY_CODE + "&appid=" + API_KEY;

  fetch(url)
    .then(function(res) {
      if (!res.ok) {
        setStatus("City not found", "error");
        return null;
      }
      return res.json();
    })
    .then(function(data: WeatherResponse | null) {
      if (!data) return;

      setStatus(""); // clear status
      renderWeather(data); // render the weather data
    })
    .catch(function(err) {
      console.error(err);
      setStatus("Network error", "error");
    });
}

// ────────────────────────────── EVENT LISTENERS ──────────────────────────────
// Search button click
searchBtn.addEventListener("click", () => {
  fetchWeather(cityInput.value);
});

// Enter key press on input
cityInput.addEventListener("keydown", (e: KeyboardEvent) => {
  if (e.key === "Enter") {
    fetchWeather(cityInput.value);
  }
});

// Initial weather load
fetchWeather("Mumbai");