import { useEffect, useState } from "react";
import classes from "./Countdown.module.css";

const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

function computeTimeRemaining(targetTimestamp: number) {
  const distance = Math.max(0, targetTimestamp - Date.now());
  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((distance % (1000 * 60)) / 1000),
  };
}

export default function CountDown() {
  const [targetTimestamp] = useState(() => Date.now() + THREE_DAYS_MS);
  const [remaining, setRemaining] = useState(() =>
    computeTimeRemaining(targetTimestamp),
  );

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setRemaining(computeTimeRemaining(targetTimestamp));
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [targetTimestamp]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className={classes.styleCounter} role="timer" aria-live="off">
      <div>
        <i
          className="fa-regular fa-clock"
          style={{ marginRight: "5px" }}
          aria-hidden="true"></i>
        Offer ends in {pad(remaining.days)}d: {pad(remaining.hours)}h:{" "}
        {pad(remaining.minutes)}m: {pad(remaining.seconds)}s
      </div>
    </div>
  );
}
