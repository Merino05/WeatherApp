import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function Temprature() {
  const { loading, data, error } = useSelector((state) => state);

  return (
    <div className="text-center">
      {loading ? (
        <div className="text-center m-2">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : data.main ? (
        <div>
          <div>
            <span className="temprature">{Math.round(data.main.temp)}</span>
            <span className="celcius">°C</span>
          </div>
          <h2 className="fw-bolder opacity-25">{data.weather[0].main}</h2>
        </div>
      ) : error ? (
        <div>
          <h4 className="opacity-50">Please select the correct loacation</h4>
        </div>
      ) : (
        <div>
          <h4 className="opacity-50 text-secondary">Please choose loacation</h4>
        </div>
      )}
    </div>
  );
}

export default Temprature;
