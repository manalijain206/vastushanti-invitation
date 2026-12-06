import React, { useEffect, useState } from 'react';
import { toMarathiNumber } from '../utils/marathiNumerals';

function getRemainingTime(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return {
      isCompleted: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    isCompleted: false,
    days,
    hours,
    minutes,
    seconds
  };
}

export default function CountdownTimer({ config }) {
  const { event, countdown } = config;
  const [timeLeft, setTimeLeft] = useState(() => getRemainingTime(event.isoDateTime));

  useEffect(() => {
    setTimeLeft(getRemainingTime(event.isoDateTime));
    const timerId = setInterval(() => {
      setTimeLeft(getRemainingTime(event.isoDateTime));
    }, 1000);

    return () => clearInterval(timerId);
  }, [event.isoDateTime]);

  const formatNum = (num) => {
    if (countdown.useMarathiNumerals) {
      return toMarathiNumber(num, 2);
    }
    return String(num).padStart(2, '0');
  };

  return (
    <div className="countdown-box" aria-live="polite">
      <h3 className="countdown-title">{countdown.title}</h3>

      {timeLeft.isCompleted ? (
        <div className="countdown-completed">{event.completedMessage}</div>
      ) : (
        <div className="countdown-grid">
          <div className="countdown-tile">
            <span className="countdown-tile__value">{formatNum(timeLeft.days)}</span>
            <span className="countdown-tile__label">{countdown.labels.days}</span>
          </div>
          <div className="countdown-tile">
            <span className="countdown-tile__value">{formatNum(timeLeft.hours)}</span>
            <span className="countdown-tile__label">{countdown.labels.hours}</span>
          </div>
          <div className="countdown-tile">
            <span className="countdown-tile__value">{formatNum(timeLeft.minutes)}</span>
            <span className="countdown-tile__label">{countdown.labels.minutes}</span>
          </div>
          <div className="countdown-tile">
            <span className="countdown-tile__value">{formatNum(timeLeft.seconds)}</span>
            <span className="countdown-tile__label">{countdown.labels.seconds}</span>
          </div>
        </div>
      )}
    </div>
  );
}
