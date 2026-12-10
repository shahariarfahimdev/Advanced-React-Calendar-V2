export const months = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December"
];

export const weekdays = [
  "Sunday", "Monday", "Tuesday", "Wednesday",
  "Thursday", "Friday", "Saturday"
];

export function isToday(date) {
  return date.toDateString() === new Date().toDateString();
}

export function getMonthData(year, month) {
  const first = new Date(year, month, 1);
  const offset = first.getDay();

  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(year, month, i - offset + 1);

    return {
      date,
      day: date.getDate(),
      currentMonth: date.getMonth() === month,
      today: isToday(date),
      weekend: [0, 6].includes(date.getDay())
    };
  });
}

export function getNextMonth(year, month) {
  return new Date(year, month + 1, 1);
}

export function getPreviousMonth(year, month) {
  return new Date(year, month - 1, 1);
}

export function getFullYear(year) {
  return months.map((name, month) => ({
    year,
    month,
    name,
    days: getMonthData(year, month)
  }));
}