import React, { useState, useEffect } from "react";
import "../styles/App.css";

const App = () => {
  const [time, setTime] = useState(0);
  const [timer, setTimer] = useState(null);

  const handleKeyDown = (e) => {
    if (e.keyCode === 13) {
      clearInterval(timer);
      const time = Math.floor(e.target.value);
      if (isNaN(time) || time <= 0) {
        setTime(0);
      } else {
        setTime(time);
        setTimer(
          setInterval(() => {
            setTime((time) => time - 1);
          }, 1000)
        );
      }
    }
  };

  useEffect(() => {
    if (time === 0) {
      clearInterval(timer);
    }
  }, [time]);

  return (
    <div className="wrapper">
      <div id="whole-center">
        <h1>
          Reverse countdown for
          <input id="timeCount" onKeyDown={handleKeyDown} /> sec.
        </h1>
      </div>
      <div id="current-time">{time}</div>
    </div>
  );
};

export default App;
