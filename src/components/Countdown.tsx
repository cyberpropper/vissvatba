import { useEffect, useMemo, useState } from "react";
import { wedding } from "../data/wedding";

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
};

function getTimeLeft(): TimeLeft {
  const difference = new Date(wedding.date.iso).getTime() - Date.now();
  const safe = Math.max(0, difference);
  return {
    days: Math.floor(safe / 86_400_000),
    hours: Math.floor((safe / 3_600_000) % 24),
    minutes: Math.floor((safe / 60_000) % 60),
    seconds: Math.floor((safe / 1_000) % 60),
    isPast: difference <= 0
  };
}

export function Countdown({ label = "До нашей встречи" }: { label?: string }) {
  const [left, setLeft] = useState(getTimeLeft);
  const units = useMemo(
    () => [
      ["дней", left.days],
      ["часов", left.hours],
      ["минут", left.minutes],
      ["секунд", left.seconds]
    ] as const,
    [left]
  );

  useEffect(() => {
    const timer = window.setInterval(() => setLeft(getTimeLeft()), 1_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="countdown" aria-live="polite">
      <p className="countdown__label">{left.isPast ? "Этот день уже наступил" : label}</p>
      <div className="countdown__units">
        {units.map(([unit, value]) => (
          <span className="countdown__unit" key={unit}>
            <strong>{String(value).padStart(2, "0")}</strong>
            <small>{unit}</small>
          </span>
        ))}
      </div>
    </div>
  );
}
