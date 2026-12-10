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
  const start = first.getDay();

  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(year, month, i - start + 1);

    return {
      date,
      day: date.getDate(),
      currentMonth: date.getMonth() === first.getMonth(),
      today: isToday(date),
      weekend: date.getDay() === 0 || date.getDay() === 6
    };
  });
}

export function getNextMonth(year, month) {
  return new Date(year, month + 1, 1);
}

export function getPreviousMonth(year, month) {
  return new Date(year, month - 1, 1);
}

export function getNextMonthBy(year, month, amount = 1) {
  return new Date(year, month + amount, 1);
}

export function getFullYear(year) {
  return Array.from({ length: 12 }, (_, month) => ({
    year,
    month,
    name: months[month],
    days: getMonthData(year, month)
  }));
}