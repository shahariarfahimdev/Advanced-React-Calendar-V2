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
        <p className="subtitle">
          Advanced Calendar · Shahariar Fahim
        </p>

        <div className="title-row">
          <button
            className="arrow"
            onClick={onPrevious}
            aria-label="Previous"
          >
            &#10094;
          </button>

          <h1>{title}</h1>

          <button
            className="arrow"
            onClick={onNext}
            aria-label="Next"
          >
            &#10095;
          </button>
        </div>
      </div>

      <nav className="controls">
        <button onClick={onToday}>Today</button>

        {["year", "month", "day"].map(item => (
          <button
            key={item}
            className={view === item ? "active" : ""}
            onClick={() => setView(item)}
          >
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </nav>
    </header>
  );
}