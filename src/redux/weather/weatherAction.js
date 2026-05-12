// weatherAction.js
import axios from "axios";
import {
  send_weather_request,
  receive_weather_response,
  receive_weather_error,
  FORECAST_LOADING,
  FORECAST_SUCCESS,
  FORECAST_ERROR,
  DAILY_LOADING,
  DAILY_SUCCESS,
  DAILY_ERROR,
} from "./weatherType";

//مبحث مربوط به redux-saga
// export const sendWeatherRequest = (query) => {
//   return {
//     type: send_weather_request,
//     payload:query
//   };
// };

export const sendWeatherRequest = () => {
  return {
    type: send_weather_request,
  };
};

export const receiveWeatherResponse = (data) => {
  return {
    type: receive_weather_response,
    payload: data,
  };
};

export const receiveWeatherError = (data) => {
  return {
    type: receive_weather_error,
    payload: data,
  };
};

const forecastLoading = () => {
  return {
    type: FORECAST_LOADING,
  };
};

const forecastSuccess = (data) => {
  return {
    type: FORECAST_SUCCESS,
    payload: data,
  };
};

const forecastError = (error) => {
  return {
    type: FORECAST_ERROR,
    payload: error,
  };
};

export const getWeatherInfo = (query) => {
  return (dispatch) => {
    dispatch(sendWeatherRequest());
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${query}&units=metric&appid=7a12e0b6f4228aec3ddf5bc1f4f6ff0f`
      )
      .then((res) => {
        dispatch(receiveWeatherResponse(res.data));
        if (res.data.coord) {
          // گرفتن مختصات و درخواست daily forecast
          const { lat, lon } = res.data.coord;
          dispatch(getDailyForecast(lat, lon));
        }
      })
      .catch((error) => {
        dispatch(receiveWeatherError(error.message));
      });
  };
};
const dailyLoading = () => {
  return {
    type: DAILY_LOADING,
  };
};

const dailySuccess = (data) => {
  return {
    type: DAILY_SUCCESS,
    payload: data.daily,
  };
};

const dailyError = (error) => {
  return {
    type: DAILY_ERROR,
    payload: error,
  };
};
export const getWeatherForecast = (query) => {
  return (dispatch) => {
    dispatch(forecastLoading());
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${query}&units=metric&appid=7a12e0b6f4228aec3ddf5bc1f4f6ff0f`
      )
      .then((res) => {
        dispatch(forecastSuccess(res.data));
      })
      .catch((error) => {
        dispatch(forecastError(error.message));
      });
  };
};
export const getDailyForecast = (lat, lon) => {
  return (dispatch) => {
    dispatch(dailyLoading());
    axios
      .get(
        `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=current,minutely,hourly,alerts&units=metric&appid=7a12e0b6f4228aec3ddf5bc1f4f6ff0f`
      )
      .then((res) => {
        dispatch(dailySuccess(res.data.daily));
      })
      .catch((error) => {
        dispatch(dailyError(error.message));
      });
  };
};
export default getWeatherInfo;
