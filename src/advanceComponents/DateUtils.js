export const MONTHS = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December"
];

export function getStringDate(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function generateMonthData(
  year = new Date().getFullYear(),
  month = new Date().getMonth()
) {
  const date = new Date(year, month, 1);

  year = date.getFullYear();
  month = date.getMonth();

  const today = getStringDate();
  const firstDay = date.getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const allDays = Array.from({ length: 42 }, (_, index) => {
    const current = new Date(year, month, index - firstDay + 1);

    return {
      date: current,
      day: current.getDate(),
      month: current.getMonth(),
      year: current.getFullYear(),
      currentMonth: current.getMonth() === month,
      weekend: current.getDay() === 0 || current.getDay() === 6,
      today: getStringDate(current) === today
    };
  });

  const weekendDays = allDays.filter(
    day => day.currentMonth && day.weekend
  ).length;

  return {
    monthData: {
      name: MONTHS[month],
      month,
      year,
      firstDay,
      totalDays,
      weekendDays,
      weekdays: totalDays - weekendDays
    },
    allDays,
    year,
    today,
    date
  };
}

export function getNextMonth(config = {}) {
  const now = new Date();

  const year = config.year ?? now.getFullYear();
  const month = config.month ?? now.getMonth();

  return generateMonthData(year, month);
}

export function getEvents(date) {
  const month = date.getMonth();
  const day = date.getDate();
  const weekday = date.getDay();

  const events = [];

  const add = (name, type = "holiday") =>
    events.push({ name, type });

  if (month === 0 && day === 1)
    add("New Year's Day");

  if (month === 0 && weekday === 1 && day >= 15 && day <= 21)
    add("Martin Luther King Jr. Day");

  if (month === 1 && day === 14)
    add("Valentine's Day", "other");

  if (month === 1 && weekday === 1 && day >= 15 && day <= 21)
    add("Presidents' Day");

  if (month === 4 && weekday === 1 && day >= 25)
    add("Memorial Day");

  if (month === 5 && day === 19)
    add("Juneteenth");

  if (month === 6 && day === 4)
    add("Independence Day");

  if (month === 8 && weekday === 1 && day <= 7)
    add("Labor Day");

  if (month === 9 && day === 31)
    add("Halloween", "other");

  if (month === 10 && weekday === 0 && day <= 7)
    add("Daylight Saving Time ends", "other");

  if (month === 10 && weekday === 2 && day >= 2 && day <= 8)
    add("Election Day", "civic");

  if (month === 10 && day === 11)
    add("Veterans Day");

  if (month === 10 && weekday === 4 && day >= 22 && day <= 28)
    add("Thanksgiving Day", "big");

  if (month === 10 && weekday === 5 && day >= 23 && day <= 29)
    add("Black Friday", "other");

  if (weekday === 1) {
    const previousThursday = new Date(date);
    previousThursday.setDate(day - 4);

    if (
      previousThursday.getMonth() === 10 &&
      previousThursday.getDate() >= 22 &&
      previousThursday.getDate() <= 28
    ) {
      add("Cyber Monday", "other");
    }
  }

  if (month === 11 && day === 25)
    add("Christmas Day");

  return events;
}