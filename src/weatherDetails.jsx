import React from "react";
import { useSelector } from "react-redux";

function WeatherDetails() {
  const state = useSelector((state) => state);
  const { data = {}, forecast = {} } = state;
  const humidity = data.main?.humidity ?? "--";
  const pressure = data.main?.pressure ?? "--";
  const windSpeed = data.wind?.speed ?? "--";
  const rainProbability =
    forecast.data?.[0]?.pop !== undefined
      ? Math.round(forecast.data[0].pop * 100)
      : "--";

  return (
    <div className="weather-details app-bg-glass p-3 m-3">
      <h4 className="mb-3">Weather Details</h4>
      <div className="d-flex justify-content-around flex-wrap">
        <div className="detail-item m-2">
          <strong>Humidity:</strong> {humidity}%
        </div>
        <div className="detail-item m-2">
          <strong>Pressure:</strong> {pressure} hPa
        </div>
        <div className="detail-item m-2">
          <strong>Wind Speed:</strong> {windSpeed} m/s
        </div>
        <div className="detail-item m-2">
          <strong>Rain Probability:</strong> {rainProbability}%
        </div>
      </div>
    </div>
  );
}

export default WeatherDetails;
