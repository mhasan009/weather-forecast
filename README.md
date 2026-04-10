# 🌤️ Classy Weather App

A modern **React Weather Application** that allows users to search for any city and view a clean, responsive **7-day weather forecast** using real-time data from the Open-Meteo API.

---

## 🚀 Live Demo

👉

---

## ✨ Features

- 🌍 Search weather by city name
- 📅 7-day weather forecast
- 🌡️ Min & max temperature display
- 🌤️ Dynamic weather icons (WMO codes)
- 🚩 Country flag for selected location
- ⚡ Fast and free API (Open-Meteo)
- 💾 Persistent search using **localStorage**
- 🔄 Built with **React Hooks + Context API**
- 🚫 No prop drilling (clean state management)

---

## 🛠️ Tech Stack

- **Frontend:** React (Hooks)
- **State Management:** Context API
- **API:** Open-Meteo (Geocoding + Forecast)
- **Styling:** CSS
- **Storage:** localStorage

---

## 📂 Project Structure

```
src/
│── context/
│   └── WeatherContext.js
│
│── components/
│   ├── Input.js
│   ├── Weather.js
│   └── Day.js
│
│── utils/
│   └── helpers.js
│
│── App.js
│── index.js
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone https://github.com/mhasan009/weather-forecast.git
cd weather-forecast
```

---

### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Start the development server

```bash
npm start
```

App will run on:

```
http://localhost:3000
```

---

## 🧠 How It Works

1. User enters a city name
2. App calls **Geocoding API** → gets latitude & longitude
3. App calls **Weather API** → fetches forecast data
4. Data is stored in **Context API**
5. UI updates automatically
6. Last searched location is saved in **localStorage**

---

## 🔑 Key Concepts Used

- `useState` → state management
- `useEffect` → lifecycle handling
- `Context API` → global state
- Lazy initialization → localStorage optimization
- Async/await → API calls

---

## 🧪 Example API Used

- Geocoding:
  `https://geocoding-api.open-meteo.com/v1/search?name=London`

- Weather:
  `https://api.open-meteo.com/v1/forecast`

---

## 🔮 Future Improvements

- 🔍 Debounced search (better performance)
- ❌ Error handling UI (invalid location)
- 📱 Mobile-first responsive UI
- 🎨 Dark mode support
- ⚡ React Query for caching
- 🔐 TypeScript migration

---

## 🐛 Known Issues

- API may return no results for invalid locations
- No debounce → multiple API calls while typing

---

## 🤝 Contributing

Contributions are welcome!

```bash
# Create a branch
git checkout -b feature/your-feature

# Commit changes
git commit -m "Add your feature"

# Push
git push origin feature/your-feature
```

---

## ⭐ Support

If you like this project:

- ⭐ Star the repo
- 🍴 Fork it
- 🛠️ Contribute

---

## 📜 License

This project is licensed under the **MIT License**.
