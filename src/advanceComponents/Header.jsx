export default function Header({
  title,
  year,
  month,
  monthly,
  onPrevious,
  onNext
}) {
  return (
    <header className="calendar-header">
      <div>
        <p className="eyebrow">
          {monthly ? "Monthly Calendar" : "Year at a glance"}
          {" | Developer: Shahariar Fahim"}
          {monthly && month !== undefined
            ? ` | Month Index: ${month}`
            : ""}
        </p>

        <h1 className="calendar-heading">
          <button
            className="nav-dot"
            onClick={onPrevious}
            aria-label="Previous"
          />

          {title} <span>{year}</span>

          <button
            className="nav-dot"
            onClick={onNext}
            aria-label="Next"
          />
        </h1>

        <p className="quote">
          “Autumn is a second spring when every leaf
          is a flower.” — Albert Camus
        </p>
      </div>

      <div className="leaves">
        <svg viewBox="0 0 40 40">
          <path
            fill="#b5502b"
            d="M20 2 L24 10 L32 7 L30 16 L38 20
            L29 25 L30 31 L22 28 L20 38 L18 28
            L10 31 L11 25 L2 20 L10 16 L8 7 L16 10 Z"
          />
        </svg>

        <svg viewBox="0 0 40 40">
          <path
            fill="#d98c2b"
            d="M20 2 Q38 17 20 34 Q2 17 20 2 Z"
          />
          <path stroke="#79583a" d="M20 12 V38" />
        </svg>

        <svg viewBox="0 0 40 40">
          <path
            fill="#6b7a3a"
            d="M20 3 Q36 15 31 24 Q20 36 9 24 Q4 15 20 3 Z"
          />
          <path stroke="#79583a" d="M20 10 V38" />
        </svg>
      </div>
    </header>
  );
}