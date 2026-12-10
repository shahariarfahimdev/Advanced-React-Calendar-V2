export default function Header({
  title,
  view,
  setView,
  onPrevious,
  onNext,
  onToday
}) {
  return (
    <header className="calendar-header">
      <div>
        <p className="eyebrow">
          Advanced Calendar · Shahariar Fahim
        </p>

        <div className="title-row">
          <button onClick={onPrevious}>❮</button>
          <h1>{title}</h1>
          <button onClick={onNext}>❯</button>
        </div>
      </div>

      <div className="view-controls">
        <button onClick={onToday}>Today</button>

        {["year", "month", "day"].map(item => (
          <button
            key={item}
            className={view === item ? "active" : ""}
            onClick={() => setView(item)}
          >
            {item[0].toUpperCase() + item.slice(1)}
          </button>
        ))}
      </div>
    </header>
  );
}