export default function BigDay({ date }) {
  return (
    <section className="day-view">
      <h2>
        {date.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric"
        })}
      </h2>

      {Array.from({ length: 24 }, (_, hour) => (
        <div className="hour-row" key={hour}>
          <span>
            {hour % 12 || 12}:00 {hour < 12 ? "AM" : "PM"}
          </span>
          <div />
        </div>
      ))}
    </section>
  );
}