# 🌦️ Weather App: Your Personal Forecast

A stunning, modern weather application with a glassmorphism design. Get real-time weather updates for any city in the world, or find out the forecast for your current location with a single click.

---

## ✨ Features

- **Global Weather Search:** Instantly get current weather data for any city around the globe.
- **Your Location Weather:** Use the "Current Location" button to get an immediate forecast for where you are.
- **Detailed Forecast:** Displays essential information:
  - Temperature (°C)
  - Humidity (%)
  - Wind Speed (km/h)
  - Precipitation
- **Sleek Glassmorphism UI:** A beautiful, translucent interface that provides a modern and elegant user experience.
- **Responsive Design:** Flawlessly adapts to any screen size, looking great on both mobile devices and desktops.
- **Dynamic Loading Indicator:** A smooth animation lets you know that data is being fetched.

---

## 🚀 Getting Started

To get this project running on your local machine, follow these simple steps.

1.  **Clone this repository:**
    ```bash
    git clone https://github.com/your-username/weather-app.git
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd weather-app
    ```

3.  **Get your OpenWeatherMap API Key.**
    This project requires an API key from [OpenWeatherMap](https://openweathermap.org/api).
    - Create a free account and subscribe to the "Current Weather Data" API.
    - You will find your API key in your account's "API keys" tab.

4.  **Add your API Key to the script.**
    - Open the `script.js` file (you may need to create this file if it doesn't exist).
    - Add the following line and replace the placeholder with your key.

    ```javascript
    // In script.js
    const apiKey = "YOUR_OPENWEATHERMAP_API_KEY_HERE";
    ```

5.  **Launch `index.html` in your browser.**
    Simply open the `index.html` file in your favorite web browser to start using the app.

---

## 🛠️ Tech Stack

- **HTML5:** For the core structure of the application.
- **CSS3:** For the beautiful glassmorphism styling and responsive layout.
- **JavaScript (ES6+):** For handling API requests, geolocation, and dynamically updating the DOM.
- **OpenWeatherMap API:** As the source for real-time weather data.

---

## 💡 How to Use

1.  Type a city name into the search box and click the **Search** button.
2.  Alternatively, click the **Current Location** button to automatically fetch weather for your area.
3.  View the detailed weather conditions displayed in the card.

---

> **Made with ❤️ by Rounak Jain**