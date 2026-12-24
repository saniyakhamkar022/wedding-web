/**
 * Computes remaining time until an ISO timestamp anchored in IST (+05:30).
 * Always uses real current UTC epoch time (`Date.now()`), which works accurately
 * regardless of the visitor's local browser timezone.
 */
export function getTimeRemainingIST(targetIsoIST) {
  const targetMs = new Date(targetIsoIST).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return {
      isComplete: true,
      totalMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const seconds = Math.floor((diff / 1000) % 60);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  return {
    isComplete: false,
    totalMs: diff,
    days,
    hours,
    minutes,
    seconds,
  };
}

export function padTwoDigits(value) {
  return String(value).padStart(2, '0');
}
