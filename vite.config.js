import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

const withWeatherApiKey = (path, apiKey) => {
  const [basePath, query = ""] = path.split("?");
  const searchParams = new URLSearchParams(query);
  searchParams.set("appid", apiKey);
  searchParams.set("units", "metric");

  return `${basePath}?${searchParams.toString()}`;
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const weatherApiKey = env.WEATHER_API_KEY;

  if (!weatherApiKey) {
    throw new Error("Missing WEATHER_API_KEY environment variable.");
  }

  const weatherProxy = {
    target: "https://api.openweathermap.org",
    changeOrigin: true,
  };

  return {
    plugins: [react()],
    server: {
      proxy: {
        "/api/weather": {
          ...weatherProxy,
          rewrite: (path) =>
            withWeatherApiKey(
              path.replace(/^\/api\/weather/, "/data/2.5/weather"),
              weatherApiKey
            ),
        },
        "/api/forecast": {
          ...weatherProxy,
          rewrite: (path) =>
            withWeatherApiKey(
              path.replace(/^\/api\/forecast/, "/data/2.5/forecast"),
              weatherApiKey
            ),
        },
      },
    },
    preview: {
      proxy: {
        "/api/weather": {
          ...weatherProxy,
          rewrite: (path) =>
            withWeatherApiKey(
              path.replace(/^\/api\/weather/, "/data/2.5/weather"),
              weatherApiKey
            ),
        },
        "/api/forecast": {
          ...weatherProxy,
          rewrite: (path) =>
            withWeatherApiKey(
              path.replace(/^\/api\/forecast/, "/data/2.5/forecast"),
              weatherApiKey
            ),
        },
      },
    },
  };
});
