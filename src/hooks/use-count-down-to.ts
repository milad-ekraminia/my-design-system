import { useEffect, useMemo, useRef, useState } from "react";

export const useCountdownTo = (targetIso?: string | null) => {
  const targetMs = useMemo(() => {
    if (!targetIso) return null;
    const ms = new Date(targetIso).getTime();
    return Number.isFinite(ms) ? ms : null;
  }, [targetIso]);
  
  const [now, setNow] = useState(() => Date.now());
  const wasOverRef = useRef(false); // 👈 important

  useEffect(() => {
    if (!targetMs) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  const remainingMs = useMemo(() => {
    if (!targetMs) return 0;
    return Math.max(0, targetMs - now);
  }, [targetMs, now]);
  
  const totalSec = Math.floor(remainingMs / 1000);
  const isOver = totalSec <= 0;

  const justFinished = isOver && !wasOverRef.current;
  
  useEffect(() => {
    if (isOver) {
      wasOverRef.current = true;
    }
  }, [isOver]);
  
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;

  // console.log("🚀 ~ useCountdownTo ~ targetMs:", targetMs , h , m ,s)
  console.log("🚀 ~ useCountdownTo ~ targetMs:", {
    targetIso,
    targetMs,
    now,
    diff: targetMs ? targetMs - now : null,
    nowIso: new Date(now).toISOString(),
    targetIsoParsed: targetIso ? new Date(targetIso).toISOString() : null,
  });
  const label = `${String(h).padStart(2, "0")}:${String(m).padStart(
    2,
    "0"
  )}:${String(s).padStart(2, "0")}`;

  return {
    isOver,
    justFinished, // ✅ THIS is what we need
    label,
  };
};
