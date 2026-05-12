import {
  DAILY_ERROR,
  DAILY_LOADING,
  DAILY_SUCCESS,
  FORECAST_ERROR,
  FORECAST_LOADING,
  FORECAST_SUCCESS,
  receive_weather_error,
  receive_weather_response,
  send_weather_request,
} from "./weatherType";

const initialState = {
  loading: false,
  data: {},
  error: "",
  forecast: {
    loading: false,
    data: [],
    error: null,
  },
  daily: {
    loading: false,
    data: [],
    error: null,
  },
};

const weatherReducer = (state = initialState, action) => {
  switch (action.type) {
    case send_weather_request:
      return { ...state, loading: true };
    case receive_weather_response:
      return { loading: false, data: action.payload, error: "" };
    case receive_weather_error:
      return { loading: false, data: {}, error: action.payload };
    case FORECAST_LOADING:
      return {
        ...state,
        forecast: { ...state.forecast, loading: true, error: null },
      };
    case FORECAST_SUCCESS:
      return {
        ...state,
        forecast: {
          ...state.forecast,
          loading: false,
          data: action.payload.list,
          error: null,
        },
      };
    case FORECAST_ERROR:
      return {
        ...state,
        forecast: {
          ...state.forecast,
          loading: false,
          error: action.payload,
        },
      };
    case DAILY_LOADING:
      return {
        ...state,
        daily: { ...state.daily, loading: true, error: null },
      };
    case DAILY_SUCCESS:
      return {
        ...state,
        daily: {
          ...state.daily,
          loading: false,
          data: action.payload.daily, // daily array از One Call API
          error: null,
        },
      };
    case DAILY_ERROR:
      return {
        ...state,
        daily: {
          ...state.daily,
          loading: false,
          error: action.payload,
        },
      };
    default:
      return state;
  }
};
export default weatherReducer;
