import React, { useState, useEffect } from 'react';
import './styles.css';

const ThemeClock = () => {
  const [time, setTime] = useState(new Date());
  const [theme, setTheme] = useState('purple');

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };

  const formatDate = (date) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const themes = [
    { name: 'Purple', value: 'purple' },
    { name: 'Ocean', value: 'ocean' },
    { name: 'Sunset', value: 'sunset' },
    { name: 'Forest', value: 'forest' },
    { name: 'Midnight', value: 'midnight' },
    { name: 'Rose', value: 'rose' }
  ];

  useEffect(() => {
    document.body.className = `theme-${theme}`;
  }, [theme]);

  return (
    <>
      {/* Background particles */}
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            width: `${Math.random() * 10 + 5}px`,
            height: `${Math.random() * 10 + 5}px`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 15}s`,
            animationDuration: `${Math.random() * 10 + 10}s`
          }}
        />
      ))}

      <div className="clock-container">
        <div className="time-display">{formatTime(time)}</div>
        <div className="date-display">{formatDate(time)}</div>
        <div className="theme-buttons">
          {themes.map((t) => (
            <button
              key={t.value}
              className={`theme-btn btn-${t.value}`}
              onClick={() => setTheme(t.value)}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default ThemeClock;