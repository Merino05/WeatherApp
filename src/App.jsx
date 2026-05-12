import { useEffect, useState } from "react";
import "./App.css";
import Temprature from "./temprature";
import DayStatus from "./dayStatus";
import DateComponent from "./date";
import { useDispatch, useSelector } from "react-redux";
import {
  getWeatherInfo,
  getWeatherForecast,
  getDailyForecast,
  sendWeatherRequest,
} from "./redux/weather/weatherAction";
import Dropdown from "./locatSelection";
import DailyStatus from "./dailyForecast";
import WeatherDetails from "./weatherDetails";
function App() {
  const { loading, data, error } = useSelector((state) => state);
  const [backMode, setBackMode] = useState("sun");
  const [localDateTime, setLocalDateTime] = useState(new Date());
  // const now = new Date();
  const hour = localDateTime.getHours();
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (!data.main) return;

    let temp = data.main.temp;

    if (hour >= 20 || hour < 6) {
      setBackMode("night");
    } else {
      if (temp < 12) {
        setBackMode("cold");
      } else if (temp >= 12 && temp < 40) {
        setBackMode("sun");
      } else if (temp >= 40) {
        setBackMode("hot");
      } else {
        setBackMode("sun");
      }
    }
  }, [data, hour]);

  useEffect(() => {
    document.body.className = backMode;
  }, [backMode]);

  const dispatch = useDispatch();
  const [query, setquery] = useState("");


  const handleGetWeather = (e) => {
    e.preventDefault();
    dispatch(getWeatherInfo(query));
    dispatch(getWeatherForecast(query));
    dispatch(getDailyForecast(query));

    // setquery(""); // پاک کردن input بعد از جستجو

    //  : مبحث مربوط به redux-saga
    //اکشنی که موقع ارسال درخواست صدا میزدیم
    // dispatch(sendWeatherRequest(query))


  };

  const getWeatherImage = () => {
    if (!data.weather) return "/src/assets/sun.png";

    const weatherType = data.weather[0].main.toLowerCase();

    if (hour >= 20 || hour < 6) {
      return "/src/assets/night.png";
    }

    switch (weatherType) {
      case "clear":
        return "/src/assets/sun.png";
      case "clouds":
        return "/src/assets/windy.png";
      case "rain":
      case "drizzle":
        return "/src/assets/rainy.png";
      case "snow":
        return "/src/assets/snowy.png";
      case "fog":
      case "mist":
      case "haze":
        return "/src/assets/foggy.png";
      default:
        return "/src/assets/sun.png";
    }
  };

  return (
    <>
      <div className="body text-center " style={{ minHeight: "100vh" }}>
        <div>
          <div className="d-flex ">
            <Dropdown />
          </div>

          <div className="m-3 fade-slide-up">
            <Temprature />
          </div>
          <div className="image m-2 fade-slide-up">
            <img src={getWeatherImage()} alt="weather" className="w-50" />
          </div>
          <h2 className="m-2 fade-slide-up">
            <form onSubmit={handleGetWeather}>
              <input
                type="text"
                className="input app-bg-glass w-75 rounded-3"
                placeholder="City"
                value={query}
                onChange={(e) => {
                  setquery(e.target.value);
                }}
              />
            </form>
          </h2>
          <div className="m-2 fade-slide-up">
            <DateComponent onTimeChange={setLocalDateTime} />
          </div>
        </div>
        <div>
          <div className="d-lg-none fade-slide-up">
            <button
              className="btn app-bg-glass my-3"
              onClick={() => setShowDetails(!showDetails)}
            >
              {showDetails ? "Hide Details" : "More Details"}
            </button>

            {showDetails && (
              <div>
                <div
                  className="mx-auto rounded-5 w-100"
                  style={{ maxWidth: "95%" }}
                >
                  <DailyStatus />
                </div>
                <div
                  className="mx-auto rounded-5 w-100"
                  style={{ maxWidth: "95%" }}
                >
                  <WeatherDetails />
                </div>
              </div>
            )}
          </div>
          <div
            className={`bottom-0 start-0 end-0 px-3 pb-3 ${
              showDetails ? "position-relative" : "position-fixed d-lg-relative"
            }`}
          >
            <div
              className="mx-auto p-3 rounded-5 app-bg-glass w-100"
              style={{ maxWidth: "95%" }}
            >
              <DayStatus />
            </div>
          </div>

          <div className="d-none d-lg-block">
            <div className=" bottom-0 start-0 end-0 ">
              <div
                className="mx-auto rounded-5 w-100"
                style={{ maxWidth: "95%" }}
              >
                <DailyStatus />
              </div>
            </div>
            <div className=" bottom-0 start-0 end-0 ">
              <div
                className="mx-auto rounded-5 w-100"
                style={{ maxWidth: "95%" }}
              >
                <WeatherDetails />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
