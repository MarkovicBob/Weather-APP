# 🌤️ SkyWatch 2025

**SkyWatch 2025** is a responsive weather forecast web application that provides users with real-time weather data and hourly forecasts for any city worldwide.  
The app is built using **React**, styled with **CSS**, and consumes the **OpenWeatherMap API** for accurate and up-to-date weather data.

---

## 🔗 Live Demo

👉 [https://skywatch2025.netlify.app](https://skywatch2025.netlify.app)

---

## 🛠️ Technologies Used

- **Frontend**: React, Vite  
- **Styling**: CSS (custom styles)  
- **API**: OpenWeatherMap  
- **Deployment**: Netlify  

---

## 📱 Responsive Design

SkyWatch 2025 is fully responsive and optimized for:
- 🖥️ Desktop and Laptop screens  
- 📱 Mobile devices  
- 📱 Tablets  

---

## 📸 Screenshots

![Desktop View](./desktop01.png)

![Weather Results](./desktop02.png)

![Mobile View](./mobile.png)

**Demo video:**

<a href="https://portfoliobob.netlify.app/projects/weather/demo.mp4"><img src="https://portfoliobob.netlify.app/projects/weather/poster.webp" alt="Demo video" width="100%"></a>

<sub>▶ Click the image to watch the demo · live: <a href="https://skywatch2025.netlify.app/">skywatch2025.netlify.app</a></sub>

---

## ⚙️ Installation & Usage

1. Clone the repository:
   ```bash
   git clone git@github.com:MarkovicBob/Weather-APP.git
   cd weather-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the app:
   ```bash
   npm run dev
   ```

4. Open in browser:
   ```
   http://localhost:5173
   ```

---

## 🔑 API Key Setup

To use this app, sign up at [OpenWeatherMap](https://openweathermap.org/api) and get your API key.  
Then create a `.env.local` file in the root folder of your project and add:

```env
WEATHER_API_KEY=your_api_key_here
```

> ⚠️ Do not expose the API key in frontend code.  
> The app now uses a Vite server proxy (`/api/weather` and `/api/forecast`) so the key stays server-side.

---

## 📬 Contact

- [LinkedIn](https://www.linkedin.com/in/boban-markovic-b820b415a)  
- Email: sayby19@gmail.com

---

## 📄 License

This project is licensed under the MIT License.
