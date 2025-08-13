const apiKey = "YOUR_API_KEY"; 

const searchBtn = document.querySelector("button");
const searchInput = document.querySelector("input");
const forecastContainer = document.getElementById("forecast-cards");
const errorContainer = document.getElementById("error-message");

async function getWeather(city) {
    try {
       
        const geocodeRes = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${apiKey}`);
        const geocodeData = await geocodeRes.json();
        
        if (!geocodeData.length) throw new Error("City not found");

        const { lat, lon } = geocodeData[0];

        
        const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,current,alerts&units=metric&appid=${apiKey}`);
        const forecastData = await forecastRes.json();

        showForecast(forecastData.daily);
        showError(""); 
    } catch (err) {
        showForecast([]);
        showError("⚠️ Unable to fetch weather. Please check the city name.");
    }
}

function showForecast(daily) {
    forecastContainer.innerHTML = "";

    if (!daily || daily.length === 0) return;

    for (let i = 0; i < 7; i++) {
        const day = daily[i];
        const date = new Date(day.dt * 1000).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
        const temp = Math.round(day.temp.day);
        const icon = day.weather[0].icon;
        const description = day.weather[0].description;

        const card = `
            <div class="day-card">
                <p>${date}</p>
                <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="${description}">
                <p>${temp}°C</p>
                <small>${description}</small>
            </div>
        `;

        forecastContainer.innerHTML += card;
    }
}

function showError(message) {
    if (errorContainer) {
        errorContainer.textContent = message;
    } else {
        alert(message);
    }
}

// Search button click
searchBtn.addEventListener("click", () => {
    const city = searchInput.value.trim();
    if (city) getWeather(city);
});

// Enter key press
searchInput.addEventListener("keypress", e => {
    if (e.key === "Enter") {
        const city = searchInput.value.trim();
        if (city) getWeather(city);
    }
});
