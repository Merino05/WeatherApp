import React, { useState, useEffect } from "react";
import "./App.css";

function Dropdown() {
  const [open, setOpen] = useState(false);

  const toggleDropdown = () => {
    setOpen(!open);
  };

  // افکت border برای دکمه‌ها
  useEffect(() => {
    if (!open) return; // فقط وقتی منو بازه اجرا بشه

    const buttons = document.querySelectorAll(".button-bg-glass");

    const handleMove = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      e.currentTarget.style.setProperty("--x", `${x}px`);
      e.currentTarget.style.setProperty("--y", `${y}px`);
    };

    const handleLeave = (e) => {
      e.currentTarget.style.setProperty("--x", `50%`);
      e.currentTarget.style.setProperty("--y", `50%`);
    };

    buttons.forEach((btn) => {
      btn.addEventListener("mousemove", handleMove);
      btn.addEventListener("mouseleave", handleLeave);
    });

    // پاکسازی لیسنرها وقتی منو بسته میشه یا کامپوننت آپدیت میشه
    return () => {
      buttons.forEach((btn) => {
        btn.removeEventListener("mousemove", handleMove);
        btn.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, [open]); // هر بار که open تغییر کنه اجرا میشه

  return (
    <div className="dropdown">
      <button
        className="locat app-bg-glass rounded-3"
        onClick={toggleDropdown}
        onBlur={() => setOpen(false)} // وقتی فوکوس از دکمه رفت، منو بسته بشه
      >
        <i className="bi bi-geo-alt-fill"></i>
      </button>

      {open && (
        <div className="dropdown-content">
          <button className="button-bg-glass">Locat1</button>
          <button className="button-bg-glass">Locat2</button>
          <button className="button-bg-glass">Locat3</button>
        </div>
      )}
    </div>
  );
}

export default Dropdown;
