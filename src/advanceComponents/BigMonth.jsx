import { getMonthData, weekdays } from "./DateUtils";
import "./BigMonth.css";

export default function BigMonth({
  year,
  month,
  onSelect
}) {
  const days = getMonthData(year, month);

  return (
    <section className="big-month">
      <div className="month-weekdays">
        {weekdays.map(day => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="month-grid">
        {days.map(item => (
          <button
            key={item.date.toISOString()}
            onClick={() => onSelect(item.date)}
            className={[
              "month-cell",
              item.today ? "today" : "",
              item.weekend ? "weekend" : "",
              !item.currentMonth ? "outside" : ""
            ].join(" ")}
          >
            {item.day}
          </button>
        ))}
      </div>
    </section>
  );
}