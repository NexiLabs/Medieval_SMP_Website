"use client";

import { useEffect, useState } from "react";

export default function EventCountdown() {
  const eventDate = new Date("2026-10-31T18:00:00").getTime();
  const [time, setTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      const diff = eventDate - now;

      if (diff <= 0) {
        setTime("Event started!");
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);

      setTime(`${days}d ${hours}h ${mins}m`);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="card center">
      <h3>🎃 Next Seasonal Event</h3>
      <h2 className="statValue">{time || "Loading..."}</h2>
      <p>Halloween Festival countdown placeholder.</p>
    </div>
  );
}
