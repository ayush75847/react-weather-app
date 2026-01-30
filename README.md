🌦️ Weather App (React Mini Project)

A simple and interactive React Weather Application that allows users to search for a city and view current weather details such as temperature, humidity, and conditions, with dynamic images and clean UI styling.

🚀 Features

🔍 Search weather by city name

🌡️ Displays:

Current temperature

Max & Min temperature

Humidity

Feels-like temperature

Weather description

🖼️ Dynamic weather images based on conditions

⚠️ Error handling for invalid city names

🎨 Clean and responsive UI using Material UI

🔒 Environment variables used for API key (safe & secure)

🛠️ Tech Stack

React (Vite)

Material UI (MUI)

OpenWeather API

CSS

📂 Project Structure
src/
 ├─ assets/              # Weather images
 │─ SearchBox.jsx
 │─ InfoBox.jsx
 ├─ SearchBox.css
 ├─ InfoBox.css
 ├─ App.jsx
 └─ main.jsx

 🌐 API Used

OpenWeather Geocoding API

OpenWeather Current Weather API

The app first converts a city name into coordinates (latitude & longitude), then fetches weather data using those coordinates.

🔐 Environment Setup

Create a .env file in the root of the project:

VITE_WEATHER_API_KEY=your_api_key_here

▶️ How to Run Locally
# Install dependencies
npm install

# Start development server
npm run dev


Open your browser at:

http://localhost:5173

🧠 Implementation Notes

City validation is done to avoid fuzzy or incorrect API matches

Images are stored locally in assets/ to prevent UI breakage from external URLs

Conditional rendering is used to update images based on weather data

Error states are handled gracefully with user-friendly messages

📌 Possible Improvements

Add loading spinner

Add country selection

Show weather icons

Support dark mode

Add forecast (5-day weather)

👨‍💻 Author

Ayush Rawat
React Mini Project — built for learning and practice


