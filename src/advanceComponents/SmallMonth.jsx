import { months, getMonthData } from "./DateUtils";

export default function SmallMonth({
  year,
  month,
  onSelect
}) {
  const days = getMonthData(year, month);

  return (
    <article className="small-month" onClick={onSelect}>
      <h2>{months[month]}</h2>

      <div className="weekdays">
        {["S", "M", "T", "W", "T", "F", "S"].map(
          (day, i) => (
            <span key={i}>{day}</span>
          )
        )}
      </div>

      <div className="days">
        {days.map(item => (
          <span
            key={item.date.toISOString()}
            className={[
              item.currentMonth && item.today ? "today" : "",
              item.currentMonth && item.weekend ? "weekend" : ""
            ].join(" ")}
          >
            {item.currentMonth ? item.day : ""}
          </span>
        ))}
      </div>
    </article>
  );
}