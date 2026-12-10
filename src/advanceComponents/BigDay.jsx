import { months, weekdays, isToday } from "./DateUtils";

export default function BigDay({ date }) {
  return (
    <section className="big-day">
      <p className="subtitle">
        {weekdays[date.getDay()]}
      </p>

      <div className="big-day-number">
        {date.getDate()}
      </div>

      <h2>
        {months[date.getMonth()]} {date.getFullYear()}
      </h2>

      {isToday(date) && (
        <span className="today-badge">Today</span>
      )}

      <div className="daily-schedule">
        <h3>Daily Schedule</h3>

        {Array.from({ length: 24 }, (_, hour) => (
          <div className="hour-row" key={hour}>
            <span>
              {String(hour).padStart(2, "0")}:00
            </span>

            <div className="hour-space"></div>
          </div>
        ))}
      </div>
    </section>
  );
}