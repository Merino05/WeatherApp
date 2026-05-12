import React from "react";
import { useSelector } from "react-redux";

function DailyStatus() {
  const state = useSelector((state) => state);

  const { forecast = {}, data = {} } = state;
  const { loading = false, data: forecastData = [], error = null } = forecast;

  const getWeatherIcon = (weatherType) => {
    if (!weatherType) return "/src/assets/sun.png";
    const weather = weatherType.toLowerCase();

    switch (weather) {
      case "clear":
        return "/src/assets/sun.png";
      case "clouds":
      case "cloudy":
        return "/src/assets/windy.png";
      case "rain":
      case "drizzle":
      case "shower rain":
        return "/src/assets/rainy.png";
      case "snow":
        return "/src/assets/snowy.png";
      case "fog":
      case "mist":
      case "haze":
        return "/src/assets/foggy.png";
      case "thunderstorm":
        return "/src/assets/stormy.png";
      default:
        return "/src/assets/sun.png";
    }
  };

  // گروه‌بندی داده‌های ۳ ساعته به روزانه
  const groupByDay = (list) => {
    const days = {};
    list.forEach((item) => {
      const date = item.dt_txt.split(" ")[0]; // فقط تاریخ
      if (!days[date]) {
        days[date] = [];
      }
      days[date].push(item);
    });
    return Object.entries(days).map(([date, items]) => {
      const temps = items.map((i) => i.main.temp);
      const minTemp = Math.min(...temps);
      const maxTemp = Math.max(...temps);

      // انتخاب وضعیت غالب (اولین یا بیشترین تکرار)
      const weatherType = items[0].weather[0].main;
      const description = items[0].weather[0].description;

      return {
        date,
        minTemp,
        maxTemp,
        weatherType,
        description,
      };
    });
  };

  const next5Days =
    forecastData.length > 0 ? groupByDay(forecastData).slice(0, 5) : [];

  return (
    <>
      {loading ? (
        <div className="text-center py-4">
          <div className="spinner-border text-light" role="status">
            <span className="visually-hidden">Loading forecast...</span>
          </div>
          <div className="text-light mt-2">Loading daily forecast...</div>
        </div>
      ) : error ? (
        <div className="text-center py-4">
          <h4 className="opacity-50 text-light">Error loading forecast</h4>
        </div>
      ) : next5Days.length === 0 ? (
        <div className="text-center py-4">
          <h4 className="opacity-50 text-light">
            Search for a city to see 5-day forecast
          </h4>
        </div>
      ) : (
        <div>
          <div className="days w-100 d-flex justify-content-around">
            {next5Days.map((dayData, index) => {
              const localDate = new Date(dayData.date);
              const iconSrc = getWeatherIcon(dayData.weatherType);

              return (
                <div
                  key={`day-${index}`}
                  className="day text-center app-bg-glass m-3 p-3"
                >
                  <div className="date">
                    {localDate.toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </div>
                  <div className="temp">
                    {Math.round(dayData.minTemp)}° /{" "}
                    {Math.round(dayData.maxTemp)}°
                  </div>
                  <div className="imageSm">
                    <img
                      className="imageSm"
                      src={iconSrc}
                      alt={dayData.weatherType}
                    />
                  </div>
                  <div className="description opacity-50">
                    {dayData.description}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

export default DailyStatus;
