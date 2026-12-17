import { premiumForDate } from "./PremiumUtils.js";

export const MONTHS = [
    "January", "February", "March",
    "April", "May", "June",
    "July", "August", "September",
    "October", "November", "December"
];

export const WEEKDAYS = [
    "Sunday", "Monday", "Tuesday",
    "Wednesday", "Thursday", "Friday", "Saturday"
];

export function formatDate(date) {
    return `${date.getFullYear()}-${String(
        date.getMonth() + 1
    ).padStart(2, "0")}-${String(
        date.getDate()
    ).padStart(2, "0")}`;
}

export function isToday(year, month, day) {
    const today = new Date();

    return Number(year) === today.getFullYear()
        && Number(month) === today.getMonth()
        && Number(day) === today.getDate();
}

export function getHoliday(year, month, day) {
    const weekday = new Date(year, month, day).getDay();

    if (month === 0 && day === 1)
        return "New Year's Day";

    if (month === 0 && weekday === 1 && day >= 15 && day <= 21)
        return "Martin Luther King Jr. Day";

    if (month === 1 && day === 14)
        return "Valentine's Day";

    if (month === 1 && weekday === 1 && day >= 15 && day <= 21)
        return "Presidents' Day";

    if (month === 4 && weekday === 1 && day >= 25)
        return "Memorial Day";

    if (month === 5 && day === 19)
        return "Juneteenth";

    if (month === 6 && day === 4)
        return "Independence Day";

    if (month === 8 && weekday === 1 && day <= 7)
        return "Labor Day";

    if (month === 9 && weekday === 1 && day >= 8 && day <= 14)
        return "Columbus Day";

    if (month === 9 && day === 31)
        return "Halloween";

    if (month === 10 && day === 11)
        return "Veterans Day";

    if (month === 10 && weekday === 4 && day >= 22 && day <= 28)
        return "Thanksgiving Day";

    if (month === 10 && weekday === 5 && day >= 23 && day <= 29)
        return "Black Friday";

    if (month === 11 && day === 25)
        return "Christmas Day";

    if (month === 11 && day === 31)
        return "New Year's Eve";

    return "";
}

export function getEvents(year, month, day) {
    if (year instanceof Date) {
        const date = year;

        year = date.getFullYear();
        month = date.getMonth();
        day = date.getDate();
    }

    const holiday = getHoliday(year, month, day);

    return holiday ? [holiday] : [];
}

export function generateMonthData(
    year = new Date().getFullYear(),
    month = new Date().getMonth()
) {
    const date = new Date(year, month, 1);

    year = date.getFullYear();
    month = date.getMonth();

    const firstDay = date.getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const allDays = [];

    let weekdays = 0;
    let weekendDays = 0;
    let premiumTotal = 0;

    for (let i = 0; i < 42; i++) {
        const currentDate = new Date(
            year,
            month,
            i - firstDay + 1
        );

        const currentMonth = currentDate.getMonth() === month;

        const weekend =
            currentDate.getDay() === 0 ||
            currentDate.getDay() === 6;

        const day = currentDate.getDate();

        const premium = currentMonth ? premiumForDate(currentDate) : 0;
        if (currentMonth) {
            premiumTotal += premium;
            weekend ? weekendDays++ : weekdays++;
        }

        allDays.push({
            date: currentDate,
            premium,
            day,
            year: currentDate.getFullYear(),
            month: currentDate.getMonth(),
            currentMonth,
            weekend,
            today: isToday(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                day
            ),
            holiday: getHoliday(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                day
            )
        });
    }

    return {
        monthData: {
            name: MONTHS[month],
            month,
            year,
            firstDay,
            daysInMonth,
            totalDays: daysInMonth,
            premiumTotal,
            weekdays,
            weekendDays
        },
        allDays,
        year,
        month,
        today: formatDate(new Date()),
        date
    };
}

export function getNextMonth(config = {}) {
    const now = new Date();

    return generateMonthData(
        config.year ?? now.getFullYear(),
        (config.month ?? now.getMonth()) + 1
    );
}

export function getPreviousMonth(config = {}) {
    const now = new Date();

    return generateMonthData(
        config.year ?? now.getFullYear(),
        (config.month ?? now.getMonth()) - 1
    );
}

export function generateYearData(
    year = new Date().getFullYear()
) {
    return MONTHS.map((_, month) =>
        generateMonthData(year, month)
    );
}