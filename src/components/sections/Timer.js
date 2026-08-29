import React, { useState, useEffect } from 'react';
import '../../assets/styles/Timer.css'

const Timer = () => {
  // Set your deadline
  const deadline = new Date('2025-10-30T23:59:59'); 

  const calculateTimeLeft = () => {
    const now = new Date();
    const difference = deadline - now;

    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = null; 
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return <div className="timer-up">Deadline Reached!</div>;
  }

  return (
    <div className="timer-container">
      <h2>Deadline To Enroll: October 30, 2025</h2>
      <div className="timer">
        <div className="timer-item">
          <span>{timeLeft.days}</span>
          <small>Days</small>
        </div>
        <div className="timer-item">
          <span>{timeLeft.hours}</span>
          <small>Hours</small>
        </div>
        <div className="timer-item">
          <span>{timeLeft.minutes}</span>
          <small>Minutes</small>
        </div>
        <div className="timer-item">
          <span>{timeLeft.seconds}</span>
          <small>Seconds</small>
        </div>
      </div>
    </div>
  );
};

export default Timer;
