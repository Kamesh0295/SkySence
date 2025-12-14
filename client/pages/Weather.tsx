import { useState } from "react";
import { Layout } from "@/components/Layout";
import { DashboardNav } from "@/components/DashboardNav";
import { Search, Cloud, Loader2 } from "lucide-react";

interface CurrentWeather {
  coord?: { lat: number; lon: number };
  name: string;
  sys?: { country?: string };
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
  };
  weather: { main: string; description: string; icon: string }[];
  wind: { speed: number };
}

interface DailyForecast {
  dt: number;
  main: { temp: number };
  weather: { main: string; description: string; icon: string }[];
}

const POPULAR_CITIES = [
  "Tokyo",
  "New York",
  "London",
  "Paris",
  "Sydney",
  "Coimbatore",
];

export default function Weather() {
  const [city, setCity] = useState("");
  const [current, setCurrent] = useState<CurrentWeather | null>(null);
  const [forecast, setForecast] = useState<DailyForecast[]>([]);
  const [unit] = useState<"metric" | "imperial">("metric");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  async function handleSearch(targetCity?: string) {
    const query = (targetCity ?? city).trim();
    if (!query) {
      setError("Please enter a city name.");
      return;
    }

    if (!apiKey) {
      setError(
        "Missing OpenWeather API key. Please set VITE_WEATHER_API_KEY in your .env file."
      );
      return;
    }

    setLoading(true);
    setError("");
    setCurrent(null);
    setForecast([]);

    try {
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          query
        )}&appid=${apiKey}&units=${unit}`
      );

      if (!currentRes.ok) {
        const errorText = await currentRes.text();
        console.error("OpenWeather error:", currentRes.status, errorText);

        if (currentRes.status === 404) {
          throw new Error("City not found. Please check the spelling.");
        }

        if (currentRes.status === 401) {
          throw new Error(
            "Invalid or inactive API key. Please double-check your OpenWeather key."
          );
        }

        throw new Error(
          `Weather service error (${currentRes.status}). Please try again later.`
        );
      }

      const currentData: any = await currentRes.json();
      setCurrent(currentData);

      if (currentData.coord?.lat && currentData.coord?.lon) {
        const forecastRes = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast?lat=${currentData.coord.lat}&lon=${currentData.coord.lon}&appid=${apiKey}&units=${unit}`
        );

        if (forecastRes.ok) {
          const fData: any = await forecastRes.json();
          const byDay: { [day: string]: DailyForecast } = {};

          for (const item of fData.list as DailyForecast[]) {
            const day = new Date(item.dt * 1000).toDateString();
            if (!byDay[day]) byDay[day] = item;
          }

          setForecast(Object.values(byDay).slice(0, 7));
        }
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong while fetching weather.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      <DashboardNav />
      <div className="min-h-screen md:ml-64 py-16 pb-32">
        <div className="container mx-auto px-4">
          <div className="space-y-8">
            {/* Header */}
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-2">Weather Finder</h1>
              <p className="text-muted-foreground">
                Search any city worldwide for real-time weather and forecasts
              </p>
            </div>

            {/* Search bar */}
            <div className="glass rounded-2xl p-6 flex flex-col md:flex-row gap-4 items-center max-w-xl mx-auto">
              <div className="w-full md:w-[70%] flex items-center gap-3">
                <Search className="w-5 h-5 text-muted-foreground" />
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSearch();
                  }}
                  placeholder="Enter city"
                  className="w-full bg-transparent outline-none text-sm md:text-base placeholder:text-muted-foreground"
                />
              </div>
              <button
                onClick={() => handleSearch()}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-2 text-sm font-medium hover:opacity-90 disabled:opacity-60 transition"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Search</span>
              </button>
            </div>

            {/* Quick city buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              {POPULAR_CITIES.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCity(c);
                    handleSearch(c);
                  }}
                  className="px-4 py-1.5 text-sm rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-foreground transition"
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Error message */}
            {error && (
              <div className="glass rounded-xl p-4 border border-red-500/40 text-sm text-red-300 text-center max-w-md mx-auto">
                {error}
              </div>
            )}

            {/* Results */}
            {current ? (
              <div className="grid gap-6 lg:grid-cols-[2fr,3fr] items-start">
                {/* Current weather card */}
                <div className="glass rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-semibold">
                        {current.name}
                        {current.sys?.country ? `, ${current.sys.country}` : ""}
                      </h2>
                      <p className="text-muted-foreground capitalize">
                        {current.weather?.[0]?.description ?? "Current weather"}
                      </p>
                    </div>
                    {current.weather?.[0]?.icon ? (
                      <img
                        src={`https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`}
                        alt={current.weather[0].description}
                        className="w-16 h-16"
                      />
                    ) : (
                      <Cloud className="w-12 h-12 text-primary" />
                    )}
                  </div>

                  <div className="flex items-baseline gap-4">
                    <p className="text-5xl font-bold">
                      {Math.round(current.main.temp)}°
                      {unit === "metric" ? "C" : "F"}
                    </p>
                    <p className="text-muted-foreground">
                      Feels like {Math.round(current.main.feels_like)}°
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                    <div>
                      <p className="font-medium text-foreground">Min / Max</p>
                      <p>
                        {Math.round(current.main.temp_min)}° /{" "}
                        {Math.round(current.main.temp_max)}°
                      </p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Humidity</p>
                      <p>{current.main.humidity}%</p>
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Wind</p>
                      <p>
                        {current.wind?.speed ?? 0}{" "}
                        {unit === "metric" ? "m/s" : "mph"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Forecast */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">7-Day Forecast</h3>
                  {forecast.length === 0 ? (
                    <p className="text-muted-foreground text-sm">
                      Forecast unavailable. Showing current data only.
                    </p>
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {forecast.map((day) => {
                        const date = new Date(day.dt * 1000);
                        return (
                          <div
                            key={day.dt}
                            className="glass rounded-xl p-4 text-sm space-y-2"
                          >
                            <p className="font-medium">
                              {date.toLocaleDateString(undefined, {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              })}
                            </p>
                            {day.weather?.[0]?.icon && (
                              <img
                                src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                                alt={day.weather[0].description}
                                className="w-10 h-10"
                              />
                            )}
                            <p className="text-lg font-semibold">
                              {Math.round(day.main.temp)}°
                              {unit === "metric" ? "C" : "F"}
                            </p>
                            <p className="text-muted-foreground capitalize">
                              {day.weather?.[0]?.description}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ) : !loading ? (
              <div className="glass rounded-2xl p-10 text-center">
                <Cloud className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">
                  Search for Weather
                </h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Enter a city name above or choose one of the quick locations
                  to view real-time weather and 7-day forecasts.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </Layout>
  );
}
70303903