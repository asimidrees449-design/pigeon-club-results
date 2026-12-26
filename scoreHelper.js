export function timeToMinutes(hhmm) {
  if (!hhmm || !hhmm.includes(":")) return null;
  const [h, m] = hhmm.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return null;
  return h * 60 + m;
}

export function calculateFlightMinutes(startTime, landingTimes = []) {
  const start = timeToMinutes(startTime);
  if (start === null) return 0;

  return landingTimes.reduce((sum, land) => {
    const end = timeToMinutes(land);
    if (end === null) return sum;
    const diff = end >= start ? end - start : (end + 1440) - start;
    return sum + diff;
  }, 0);
}

export function formatMinutes(totalMinutes) {
  const safe = Math.max(0, Number(totalMinutes) || 0);
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  return `${h}h ${m}m`;
}

export function rankParticipants(participants = []) {
  return [...participants]
    .map(p => ({
      ...p,
      totalMinutes: calculateFlightMinutes(p.startTime, p.landingTimes || [])
    }))
    .sort((a, b) => b.totalMinutes - a.totalMinutes);
}
