import React from "react";
import { useSelector } from "react-redux";

function DayStatus() {
  const state = useSelector((state) => state);

  // Destructure با مقادیر پیش‌فرض برای جلوگیری از error
  const { forecast = {}, data = {} } = state;

  // مقادیر پیش‌فرض برای forecast
  const { loading = false, data: forecastData = [], error = null } = forecast;

  // تابع برای گرفتن عکس مناسب بر اساس وضعیت آب و هوا و ساعت
  const getWeatherIcon = (weatherType, hour) => {
    if (!weatherType) return "/src/assets/sun.png";

    const weather = weatherType.toLowerCase();

    // اگر شب باشد (بین 20 تا 6)
    if (hour >= 20 || hour < 6) {
      return "/src/assets/night.png";
    }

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

  // تابع برای تبدیل زمان به ساعت لوکیشن انتخابی
  const getLocalTime = (dt, timezoneOffset) => {
    const utcTime = dt * 1000;
    const localTime = new Date(utcTime + (timezoneOffset || 0) * 1000);
    return localTime;
  };

  // تابع برای فرمت ساعت
  const formatTime = (date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };
  // استفاده از timezone از داده‌های current weather
  const timezone = data.timezone || 0;

  // 48 hour
  const next24Hours = forecastData.slice(0, 16);
  return (
    <>
      {loading ? (
        <div className="text-center py-4">
          <div className="spinner-border text-light" role="status">
            <span className="visually-hidden">Loading forecast...</span>
          </div>
          <div className="text-light mt-2">Loading forecast data...</div>
        </div>
      ) : error ? (
        <div className="text-center py-4">
          <h4 className="opacity-50 text-light">
            Error loading forecast: {error}
          </h4>
        </div>
      ) : !forecastData || forecastData.length === 0 ? (
        <div className="text-center py-4">
          <h4 className="opacity-50 text-light">
            Search for a city to see 24-hour forecast
          </h4>
        </div>
      ) : (
        <div>
          <div className="days app-bg-glass w-100 d-flex justify-content-around">
            {next24Hours.map((hourData, index) => {
              const localTime = getLocalTime(hourData.dt, timezone);
              const hour = localTime.getHours();
              const weatherType = hourData.weather?.[0]?.main || "Clear";
              const iconSrc = getWeatherIcon(weatherType, hour);
              const temperature = Math.round(hourData.main?.temp || 0);
              const description =
                hourData.weather?.[0]?.description || "Clear sky";

              return (
                <div
                  key={`hour-${index}`}
                  className="day text-center app-bg-glass m-3 p-3"
                >
                  <div className="temp">{temperature}°</div>
                  <div className="imageSm">
                    <img className="imageSm" src={iconSrc} alt={weatherType} />
                  </div>
                  <div className="hour">{formatTime(localTime)}</div>
                  <div className="description opacity-50">
                    <div>{description}</div>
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
export default DayStatus;
