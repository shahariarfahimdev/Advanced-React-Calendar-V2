import Day from "./Day";
import { weekdays, getMonthData } from "./DateUtils";
import "./BigMonth.css";

export default function BigMonth({
  year,
  month,
  onSelect
}) {
  const days = getMonthData(year, month);

  return (
    <section className="big-month">
      <div className="big-month-grid">
        {weekdays.map(day => (
          <div key={day} className="big-weekday">
            {day}
          </div>
        ))}

        {days.map((item, index) => (
          <Day
            key={index}
            item={item}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}