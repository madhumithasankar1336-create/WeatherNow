
/* ==========================================
   WEATHER NOW - CITY WEATHER DASHBOARD
   Complete JavaScript Functionality
   ========================================== */


/* 1. WEATHER DATA - 10 CITIES */

const weatherData = {

    chennai: {
        city: "Chennai, India",
        temperature: 30,
        condition: "Sunny",
        wind: 12,
        humidity: 65,
        visibility: 10,
        description: "A bright and beautiful day! Enjoy the sunshine and stay hydrated.",
        icon: "sunny",
        forecast: [
            { day: "MON", max: 31, min: 24, condition: "Sunny", icon: "sunny" },
            { day: "TUE", max: 29, min: 23, condition: "Cloudy", icon: "cloudy" },
            { day: "WED", max: 27, min: 22, condition: "Rainy", icon: "rainy" },
            { day: "THU", max: 30, min: 24, condition: "Partly Cloudy", icon: "cloudy" },
            { day: "FRI", max: 32, min: 25, condition: "Sunny", icon: "sunny" },
            { day: "SAT", max: 28, min: 23, condition: "Showers", icon: "rainy" },
            { day: "SUN", max: 29, min: 22, condition: "Cloudy", icon: "cloudy" }
        ]
    },

    bangalore: {
        city: "Bangalore, India",
        temperature: 26,
        condition: "Partly Cloudy",
        wind: 9,
        humidity: 72,
        visibility: 9,
        description: "A pleasant day with some clouds. Perfect weather to enjoy outdoors.",
        icon: "cloudy",
        forecast: [
            { day: "MON", max: 27, min: 19, condition: "Cloudy", icon: "cloudy" },
            { day: "TUE", max: 28, min: 20, condition: "Sunny", icon: "sunny" },
            { day: "WED", max: 25, min: 19, condition: "Rainy", icon: "rainy" },
            { day: "THU", max: 26, min: 18, condition: "Partly Cloudy", icon: "cloudy" },
            { day: "FRI", max: 27, min: 20, condition: "Sunny", icon: "sunny" },
            { day: "SAT", max: 24, min: 19, condition: "Showers", icon: "rainy" },
            { day: "SUN", max: 26, min: 18, condition: "Cloudy", icon: "cloudy" }
        ]
    },

    mumbai: {
        city: "Mumbai, India",
        temperature: 29,
        condition: "Rainy",
        wind: 15,
        humidity: 80,
        visibility: 7,
        description: "Rainy weather is expected. Keep an umbrella with you when going outside.",
        icon: "rainy",
        forecast: [
            { day: "MON", max: 29, min: 24, condition: "Rainy", icon: "rainy" },
            { day: "TUE", max: 30, min: 25, condition: "Cloudy", icon: "cloudy" },
            { day: "WED", max: 28, min: 23, condition: "Showers", icon: "rainy" },
            { day: "THU", max: 31, min: 25, condition: "Sunny", icon: "sunny" },
            { day: "FRI", max: 29, min: 24, condition: "Rainy", icon: "rainy" },
            { day: "SAT", max: 30, min: 24, condition: "Cloudy", icon: "cloudy" },
            { day: "SUN", max: 28, min: 23, condition: "Rainy", icon: "rainy" }
        ]
    },

    delhi: {
        city: "Delhi, India",
        temperature: 24,
        condition: "Cloudy",
        wind: 10,
        humidity: 55,
        visibility: 8,
        description: "Cloudy skies today with comfortable temperatures throughout the day.",
        icon: "cloudy",
        forecast: [
            { day: "MON", max: 25, min: 17, condition: "Cloudy", icon: "cloudy" },
            { day: "TUE", max: 27, min: 18, condition: "Sunny", icon: "sunny" },
            { day: "WED", max: 23, min: 16, condition: "Rainy", icon: "rainy" },
            { day: "THU", max: 24, min: 17, condition: "Cloudy", icon: "cloudy" },
            { day: "FRI", max: 26, min: 18, condition: "Sunny", icon: "sunny" },
            { day: "SAT", max: 22, min: 15, condition: "Storm", icon: "storm" },
            { day: "SUN", max: 25, min: 17, condition: "Cloudy", icon: "cloudy" }
        ]
    },

    coimbatore: {
        city: "Coimbatore, India",
        temperature: 28,
        condition: "Sunny",
        wind: 8,
        humidity: 60,
        visibility: 10,
        description: "Warm and sunny weather. Enjoy the pleasant conditions and stay hydrated.",
        icon: "sunny",
        forecast: [
            { day: "MON", max: 30, min: 22, condition: "Sunny", icon: "sunny" },
            { day: "TUE", max: 29, min: 21, condition: "Cloudy", icon: "cloudy" },
            { day: "WED", max: 27, min: 22, condition: "Rainy", icon: "rainy" },
            { day: "THU", max: 31, min: 23, condition: "Sunny", icon: "sunny" },
            { day: "FRI", max: 30, min: 22, condition: "Cloudy", icon: "cloudy" },
            { day: "SAT", max: 28, min: 21, condition: "Rainy", icon: "rainy" },
            { day: "SUN", max: 29, min: 22, condition: "Sunny", icon: "sunny" }
        ]
    },

    hyderabad: {
        city: "Hyderabad, India",
        temperature: 32,
        condition: "Sunny",
        wind: 11,
        humidity: 55,
        visibility: 10,
        description: "A warm sunny day in Hyderabad. Enjoy the bright weather.",
        icon: "sunny",
        forecast: [
            { day: "MON", max: 33, min: 24, condition: "Sunny", icon: "sunny" },
            { day: "TUE", max: 31, min: 23, condition: "Cloudy", icon: "cloudy" },
            { day: "WED", max: 30, min: 22, condition: "Rainy", icon: "rainy" },
            { day: "THU", max: 32, min: 24, condition: "Sunny", icon: "sunny" },
            { day: "FRI", max: 34, min: 25, condition: "Sunny", icon: "sunny" },
            { day: "SAT", max: 31, min: 23, condition: "Cloudy", icon: "cloudy" },
            { day: "SUN", max: 29, min: 22, condition: "Rainy", icon: "rainy" }
        ]
    },

    madurai: {
        city: "Madurai, India",
        temperature: 34,
        condition: "Sunny",
        wind: 9,
        humidity: 58,
        visibility: 10,
        description: "Warm weather with bright sunshine in Madurai.",
        icon: "sunny",
        forecast: [
            { day: "MON", max: 35, min: 25, condition: "Sunny", icon: "sunny" },
            { day: "TUE", max: 34, min: 24, condition: "Cloudy", icon: "cloudy" },
            { day: "WED", max: 32, min: 23, condition: "Rainy", icon: "rainy" },
            { day: "THU", max: 33, min: 24, condition: "Sunny", icon: "sunny" },
            { day: "FRI", max: 36, min: 25, condition: "Sunny", icon: "sunny" },
            { day: "SAT", max: 32, min: 23, condition: "Cloudy", icon: "cloudy" },
            { day: "SUN", max: 31, min: 22, condition: "Rainy", icon: "rainy" }
        ]
    },

    trichy: {
        city: "Trichy, India",
        temperature: 31,
        condition: "Cloudy",
        wind: 10,
        humidity: 68,
        visibility: 9,
        description: "Partly cloudy weather in Trichy.",
        icon: "cloudy",
        forecast: [
            { day: "MON", max: 32, min: 24, condition: "Cloudy", icon: "cloudy" },
            { day: "TUE", max: 33, min: 25, condition: "Sunny", icon: "sunny" },
            { day: "WED", max: 30, min: 23, condition: "Rainy", icon: "rainy" },
            { day: "THU", max: 31, min: 24, condition: "Cloudy", icon: "cloudy" },
            { day: "FRI", max: 34, min: 25, condition: "Sunny", icon: "sunny" },
            { day: "SAT", max: 29, min: 22, condition: "Rainy", icon: "rainy" },
            { day: "SUN", max: 30, min: 23, condition: "Cloudy", icon: "cloudy" }
        ]
    },

    salem: {
        city: "Salem, India",
        temperature: 29,
        condition: "Sunny",
        wind: 8,
        humidity: 62,
        visibility: 10,
        description: "Pleasant sunny weather in Salem.",
        icon: "sunny",
        forecast: [
            { day: "MON", max: 30, min: 22, condition: "Sunny", icon: "sunny" },
            { day: "TUE", max: 29, min: 21, condition: "Cloudy", icon: "cloudy" },
            { day: "WED", max: 28, min: 22, condition: "Rainy", icon: "rainy" },
            { day: "THU", max: 31, min: 23, condition: "Sunny", icon: "sunny" },
            { day: "FRI", max: 30, min: 22, condition: "Cloudy", icon: "cloudy" },
            { day: "SAT", max: 29, min: 21, condition: "Rainy", icon: "rainy" },
            { day: "SUN", max: 32, min: 23, condition: "Sunny", icon: "sunny" }
        ]
    },

    kochi: {
        city: "Kochi, India",
        temperature: 27,
        condition: "Rainy",
        wind: 14,
        humidity: 82,
        visibility: 7,
        description: "Rainy and humid weather in Kochi.",
        icon: "rainy",
        forecast: [
            { day: "MON", max: 28, min: 23, condition: "Rainy", icon: "rainy" },
            { day: "TUE", max: 29, min: 24, condition: "Cloudy", icon: "cloudy" },
            { day: "WED", max: 27, min: 22, condition: "Rainy", icon: "rainy" },
            { day: "THU", max: 28, min: 23, condition: "Cloudy", icon: "cloudy" },
            { day: "FRI", max: 29, min: 24, condition: "Sunny", icon: "sunny" },
            { day: "SAT", max: 26, min: 22, condition: "Storm", icon: "storm" },
            { day: "SUN", max: 27, min: 23, condition: "Rainy", icon: "rainy" }
        ]
    }

};


/* 2. GET WEATHER IMAGE */

function getWeatherIcon(iconName) {

    const icons = {
        sunny: "assets/sunny.png",
        cloudy: "assets/cloudy.png",
        rainy: "assets/rainy.png",
        storm: "assets/storm.png"
    };

    return icons[iconName] || icons.cloudy;

}


/* 3. DISPLAY CURRENT WEATHER */

function displayWeather(data) {

    document.getElementById("cityName").textContent = data.city;

    document.querySelector(".current-temp").innerHTML =
        `${data.temperature}° <span>C</span>`;

    document.querySelector(".weather-condition").textContent =
        data.condition + " Weather";

    const weatherIcon = document.getElementById("weatherIcon");

    weatherIcon.src = getWeatherIcon(data.icon);
    weatherIcon.alt = data.condition + " weather";

    document.querySelector(".temperature-description p").textContent =
        data.description;

    const stats = document.querySelectorAll(".stat-item h3");

    if (stats.length >= 3) {
        stats[0].textContent = data.wind + " km/h";
        stats[1].textContent = data.humidity + "%";
        stats[2].textContent = data.visibility + " km";
    }

    displayForecast(data.forecast);

}


/* 4. DISPLAY 7-DAY FORECAST */

function displayForecast(forecastData) {

    const forecastContainer =
        document.querySelector(".forecast-container");

    if (!forecastContainer) return;

    forecastContainer.innerHTML = "";

    forecastData.forEach((day, index) => {

        const card = document.createElement("article");

        card.className = "forecast-card";

        card.innerHTML = `
            <p class="forecast-day">${day.day}</p>

            <img
                src="${getWeatherIcon(day.icon)}"
                alt="${day.condition} weather"
                class="forecast-icon"
            >

            <h3>${day.max}°</h3>

            <p class="min-temp">${day.min}°</p>

            <p class="forecast-condition">
                ${day.condition}
            </p>
        `;

        card.style.animationDelay = `${index * 0.1}s`;

        forecastContainer.appendChild(card);

    });

}


/* 5. SEARCH CITY */

function searchCity(city) {

    const searchCityName = city.trim().toLowerCase();

    if (searchCityName === "") {

        showMessage("Please enter a city name!");

        return false;

    }

    const selectedCity = weatherData[searchCityName];

    if (!selectedCity) {

        showMessage(
            "City not found! Try Chennai, Bangalore, Mumbai, Delhi, Coimbatore, Hyderabad, Madurai, Trichy, Salem or Kochi."
        );

        return false;

    }

    displayWeather(selectedCity);

    clearMessage();

    console.log("Weather updated:", selectedCity.city);

    return true;

}


/* 6. SHOW MESSAGE */

function showMessage(message) {

    let messageElement = document.getElementById("searchMessage");

    if (!messageElement) {

        messageElement = document.createElement("p");

        messageElement.id = "searchMessage";

        messageElement.className = "search-message";

        const searchSection = document.querySelector(".search-section");

        if (searchSection) {
            searchSection.appendChild(messageElement);
        }

    }

    if (messageElement) {
        messageElement.textContent = message;
    }

}


/* 7. CLEAR MESSAGE */

function clearMessage() {

    const messageElement =
        document.getElementById("searchMessage");

    if (messageElement) {

        messageElement.remove();

    }

}


/* 8. SEARCH FORM EVENT */

const searchForm = document.getElementById("searchForm");

if (searchForm) {

    searchForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const cityInput = document.getElementById("cityInput");

        const searchButton = document.getElementById("searchButton");

        if (!cityInput || !searchButton) return;

        const city = cityInput.value;

        searchButton.textContent = "Searching...";
        searchButton.disabled = true;

        setTimeout(function() {

            searchCity(city);

            searchButton.textContent = "Search";
            searchButton.disabled = false;

        }, 400);

    });

}


/* 9. INITIAL WEATHER */

displayWeather(weatherData.chennai);


/* 10. CONSOLE MESSAGE */

console.log("WeatherNow Dashboard Loaded Successfully!");

console.log(
    "Available Cities:",
    Object.keys(weatherData)
);

console.log(
    "Total Cities:",
    Object.keys(weatherData).length
);
