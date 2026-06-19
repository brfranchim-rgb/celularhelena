import { useState, useEffect } from "react";

function brasiliaTime() {
  return new Date().toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Sao_Paulo",
    hour12: false,
  });
}

function brasiliaDate() {
  const raw = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "America/Sao_Paulo",
  });
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

export function useBrasiliaTime() {
  const [time, setTime] = useState(brasiliaTime);
  const [date, setDate] = useState(brasiliaDate);

  useEffect(() => {
    const tick = () => {
      setTime(brasiliaTime());
      setDate(brasiliaDate());
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return { time, date };
}
