import { months, weekdays, getMonthData } from "./DateUtils";

export default function SmallMonth({
  year,
  month,
  onSelect,
  onDaySelect
}) {
  const days = getMonthData(year, month);

  return (
    <section className="small-month">
      <div className="small-month-header">
        <button onClick={() => onSelect(year, month)}>
          {months[month]}
        </button>

        <span>
          {String(month + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="small-grid">
        {weekdays.map(day => (
          <span key={day} className="weekday-label">
            {day.charAt(0)}
          </span>
        ))}

        {days.map((item, index) => (
          <button
            key={index}
            disabled={!item.currentMonth}
            className={[
              "small-day",
              item.weekend ? "weekend" : "",
              item.today ? "today" : "",
              !item.currentMonth ? "hidden" : ""
            ].join(" ")}
            onClick={() => onDaySelect(item.date)}
          >
            {item.currentMonth ? item.day : ""}
          </button>
        ))}
      </div>
    </section>
  );
}