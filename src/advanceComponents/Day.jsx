export default function Day({ date, onClick }) {
  const today =
    date.toDateString() === new Date().toDateString();

  return (
    <button
      className={today ? "today" : ""}
      onClick={() => onClick(date)}
    >
      {date.getDate()}
    </button>
  );
}