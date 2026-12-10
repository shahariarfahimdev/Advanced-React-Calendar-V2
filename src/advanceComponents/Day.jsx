export default function Day({ item, onSelect }) {
  return (
    <button
      className={[
        "day-cell",
        item.weekend ? "weekend" : "",
        item.today ? "today" : "",
        !item.currentMonth ? "outside" : ""
      ].join(" ")}
      onClick={() => onSelect(item.date)}
      aria-label={item.date.toDateString()}
    >
      <span>{item.day}</span>
    </button>
  );
}