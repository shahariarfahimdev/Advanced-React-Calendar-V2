import { getEvents } from "./DateUtils";

export default function Day({ item, onSelect }) {
  if (!item.currentMonth) {
    return <div className="cell empty" />;
  }

  const events = getEvents(item.date);

  return (
    <div
      className={[
        "cell",
        item.weekend ? "weekend" : "",
        item.today ? "big-today" : ""
      ].join(" ")}
    >
      <button
        className="num date-link"
        onClick={() => onSelect(item.date)}
      >
        {item.day}
      </button>

      {item.today && (
        <span className="today-label">TODAY</span>
      )}

      {events.map(event => (
        <div
          key={event.name}
          className={`tag t-${event.type}`}
        >
          {event.name}
        </div>
      ))}
    </div>
  );
}