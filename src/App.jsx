import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import './App.css';

function App() {
  const [time, setTime] = useState(new Date());

  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();

  const secDeg = (seconds / 60) * 360;
  const minDeg = ((minutes / 60) * 360) + ((seconds / 60) * 6);
  const hourDeg = ((hours % 12) / 12 * 360) + ((minutes / 60) * 30);

  return (
    <div className="vintage-environment">
      <div className="clock-case">
        <div className="clock-face">
          
          
          {[...Array(12)].map((_, i) => (
            <div 
              key={i} 
              className="marker" 
              style={{ transform: `rotate(${i * 30}deg)` }}
            ></div>
          ))}

         
          <div className="hand hour" style={{ transform: `rotate(${hourDeg}deg)` }}></div>
          <div className="hand minute" style={{ transform: `rotate(${minDeg}deg)` }}></div>
          <div className="hand second" style={{ transform: `rotate(${secDeg}deg)` }}></div>
         
          <div className="center-pin"></div>

          
          <div className="date-window">
            <p>{format(time, 'MMM dd').toUpperCase()}</p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;