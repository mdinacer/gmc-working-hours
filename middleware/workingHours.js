const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/**
 * Allows requests only Monday–Friday between 09:00 and 16:59 local server time.
 */
function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();

  const isWeekday = day >= 1 && day <= 5;
  const isOpenHour = hour >= 9 && hour < 17;

  if (isWeekday && isOpenHour) {
    return next();
  }

  const currentTime = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return res.status(503).render("closed", {
    title: "Outside Working Hours",
    currentDay: DAYS[day],
    currentTime,
  });
}

module.exports = workingHours;
