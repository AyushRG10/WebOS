//Elements
const topBar = document.querySelector("#topBar");
const timeText = document.querySelector("#time");
const notesArea = document.querySelector("#notesArea");
const activeWindowTag = document.querySelector("#activeWindowTag");

let currentZIndex = 10;
let activeSelectedIcon = null;

//Time
function updateTime() {
  const currentTime = new Date().toLocaleString();
  if (timeText) timeText.innerHTML = currentTime;
}
setInterval(updateTime, 1000);
updateTime();

//Windows
function openWindow(windowElement) {
  if (!windowElement) return;
  windowElement.style.display = "block";
  bringToFront(windowElement);
}

function closeWindow(windowElement) {
  if (!windowElement) return;
  windowElement.style.display = "none";
  updateActiveWindowTag("Desktop");
}

function bringToFront(windowElement) {
  currentZIndex++;
  windowElement.style.zIndex = currentZIndex;
  const headerText = windowElement.querySelector(".headertext")
  updateActiveWindowTag(headerText.innerText)
}

function initializeWindow(windowId) {
  const win = document.querySelector(`#${windowId}`);
  const header = document.querySelector(`#${windowId}header`);
  const closeBtn = document.querySelector(`#${windowId}close`);
  const openBtn = document.querySelector(`#${windowId}open`);

  if (!win) return;

  // Open/Close triggers
  if (openBtn) openBtn.addEventListener("click", () => openWindow(win));
  if (closeBtn) closeBtn.addEventListener("click", () => closeWindow(win));

  // Focus window on click
  win.addEventListener("mousedown", () => bringToFront(win));

  // Enable Draggability
  makeDraggable(win, header);
}

//drag logic
function makeDraggable(element, handle) {
  let initialX = 0, initialY = 0;
  let currentX = 0, currentY = 0;

  const dragHandle = handle || element;

  dragHandle.onmousedown = startDragging;

  function startDragging(e) {
    e = e || window.event;
    e.preventDefault();
    initialX = e.clientX;
    initialY = e.clientY;

    document.onmouseup = stopDragging;
    document.onmousemove = dragElement;
  }

  function dragElement(e) {
    e = e || window.event;
    e.preventDefault();
    currentX = initialX - e.clientX;
    currentY = initialY - e.clientY;
    initialX = e.clientX;
    initialY = e.clientY;

    element.style.top = (element.offsetTop - currentY) + "px";
    element.style.left = (element.offsetLeft - currentX) + "px";
  }

  function stopDragging() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}

//notes
if (notesArea) {
  notesArea.value = localStorage.getItem('webps_hacker_notes') || "";
  notesArea.addEventListener("input", () => {
    localStorage.setItem('webps_hacker_notes', notesArea.value);
  });
}

//Active Window Tag
function updateActiveWindowTag(title) {
  if (activeWindowTag) {
    activeWindowTag.innerText = title;
  }
}

document.addEventListener("mousedown", (e) => {
  if (e.target == document.body || e.target.id == "desktopApps") {
    updateActiveWindowTag("Desktop");
  }
});

//Audio
function setupAudioSlider(sliderId, audioId) {
  const slider = document.getElementById(sliderId);
  const audio = document.getElementById(audioId);

  if (!slider || !audio) return;

  slider.addEventListener("input", (e) => {
    const volume = parseFloat(e.target.value);
    audio.volume = volume;

    if (volume > 0) {
      if (audio.paused) {
        // Safely play without triggering abort errors
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
            console.log("Play interrupted or autoplay blocked:", err);
          });
        }
      }
    } else {
      if (!audio.paused) {
        audio.pause();
      }
    }
  });
}

//Weather widget
const WMO_WEATHER_CODES = {
  0: { label: "Clear Sky" },
  1: { label: "Mainly Clear" },
  2: { label: "Partly Cloudy" },
  3: { label: "Overcast" },
  45: { label: "Foggy" },
  48: { label: "Depositing Rime Fog" },
  51: { label: "Light Drizzle" },
  53: { label: "Moderate Drizzle" },
  55: { label: "Dense Drizzle" },
  61: { label: "Slight Rain" },
  63: { label: "Moderate Rain" },
  65: { label: "Heavy Rain" },
  71: { label: "Slight Snow" },
  73: { label: "Moderate Snow" },
  75: { label: "Heavy Snow" },
  80: { label: "Slight Rain Showers" },
  81: { label: "Moderate Rain Showers" },
  82: { label: "Violent Rain Showers" },
  95: { label: "Thunderstorm" },
  96: { label: "Thunderstorm w/ Hail" }
};

async function fetchWeather() {
  const weatherContent = document.getElementById("weatherContent");
  if (!weatherContent) return;

  try {
    weatherContent.innerHTML = `<p class="weather-loading">Loading weather...</p>`;

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Failed to fetch weather");
    const data = await response.json();
    const current = data.current;

    const weatherInfo = WMO_WEATHER_CODES[current.weather_code] || {
      label: "Unknown Weather"
    }

    weatherContent.innerHTML = `<div class="weather-container">
            <p class="weather-location">📍 ${cityName}</p>
            <div class="weather-main">
              <div class="weather-temp-box">
                <span class="weather-icon">${weatherInfo.icon}</span>
                <span class="weather-temp">${Math.round(current.temperature_2m)}°F</span>
              </div>
            </div>
            <p class="weather-condition">${weatherInfo.label}</p>
            <div class="weather-details">
              <span>Humidity: ${current.relative_humidity_2m}%</span>
              <span>Wind: ${Math.round(current.wind_speed_10m)} mph</span>
            </div>
          </div>`;

  } catch (error) {
    console.error("Error fetching weather:", error);
    weatherContent.innerHTML = `<p class="weather-loading">Unable to load weather data.</p>`;
  }
}

async function initAutoLocation() {
  const weatherContent = document.getElementById("weatherContent");

  if (weatherContent) {
    weatherContent.innerHTML = `<p class="weather-loading">Locating...</p>`;
  }

  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const geoRes = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`);
          const geoData = await geoRes.json();
          const city = geoData.city || geoData.locality || "Your Location";
          fetchWeather(latitude, longitude, city);
        } catch {
          fetchWeather(latitude, longitude, "Local Area");
        }
      },
      () => fallbackIPLocation()
    );
  } else {
    fallbackIPLocation();
  }

async function fallbackIPLocation() {
  try {
    const res = await fetch("https://ipinfo.io/json");
    const data = await res.json();
    if (data.latitude && data.longitude) {
      const cityLabel = data.city ? `${data.city}, ${data.region_code} || ""}` : "Your Location";
      fetchWeather(data.latitude, data.longitude, cityLabel);
    } else {
      throw new Error("IP location not available");
    }
  } catch {
    fetchWeather(40.7128, -74.0060, "New York (Default)");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  initAutoLocation();

  const refreshBtn = document.getElementById("refreshWeather");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => {
      initAutoLocation();
    });
  }
});

  setupAudioSlider("rainVolume", "rainAudio"); //
setupAudioSlider("windVolume", "windAudio"); //
setupAudioSlider("stepsVolume", "stepsAudio"); //[cite: 2]

setupAudioSlider("rainVolume", "rainAudio");
setupAudioSlider("windVolume", "windAudio");
setupAudioSlider("stepsVolume", "stepsAudio")

//initialize windows
initializeWindow("welcome");
initializeWindow("notes");
initializeWindow("sim")

//open welcome window on initial page load
openWindow(document.querySelector("#welcome"));
