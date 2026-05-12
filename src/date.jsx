import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

function DateComponent({ onTimeChange }) {
  const { data } = useSelector((state) => state);
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    if (!data.timezone) return;

    const updateTime = () => {
      const utc = new Date().getTime() + new Date().getTimezoneOffset() * 60000;
      const localTime = new Date(utc + data.timezone * 1000);
      setDateTime(localTime);
      onTimeChange(localTime); // پاس دادن زمان به App.js
    };

    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, [data, onTimeChange]);

  return (
    <div className="text-center ">
      <div className="date">
        {dateTime.toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </div>
      <div className="time">
        {dateTime.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </div>
    </div>
  );
}

export default DateComponent;
