import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    }

    if (time === 0) {
      setIsRunning(false);
    }

    return () => clearInterval(interval);
  }, [isRunning, time]);

  const formatTime = () => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };
  const resetTimer = () => {
  setIsRunning(false);
  setTime(25 * 60);
  };

  const pauseTimer = () => {
  setIsRunning(false);
  };

  const [darkMode, setDarkMode] = useState(false);


  return (
    
    <div className={`container ${darkMode ? "dark" : ""}`}>
      <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle theme">
        {darkMode ? "☀️" : "🌙"}
      </button>

 
      
      <div className="star star-1">✦</div>
      <div className="star star-2">✧</div>
      <div className="star star-3">✦</div>
      <div className="star star-4">✧</div>




      <h1>Study Time 🍵</h1>
      

      <p className="message">
        {time === 0 ? "Break time! You did amazing 💖" : "Let’s focus for a bit ✨"}
      </p>

      <div className="timer-row">
        <button
          className="circle-btn"
          onClick={() => setTime((t) => Math.max(t - 300, 300))}
          disabled={isRunning}
        >
          ➖
        </button>

        <div className="timer">{formatTime()}</div>

        <button
          className="circle-btn"
          onClick={() => setTime((t) => t + 300)}
          disabled={isRunning}
        >
          ➕
        </button>
      </div>

      <div className="action-buttons">
        <button className="start-btn" onClick={() => setIsRunning(true)} disabled={isRunning}>
          Start
        </button>

        <button className="pause-btn" onClick={pauseTimer} disabled={!isRunning}>
          Pause
        </button>

        <button className="reset-btn" onClick={resetTimer}>
          Reset
        </button>
      </div>




    </div>
  );

  
}


export default App;
