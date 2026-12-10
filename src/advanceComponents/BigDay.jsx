import { Link, useParams, useNavigate } from "react-router-dom";
import { MONTHS, getEvents } from "./DateUtils";
import Header from "./Header";

export default function BigDay() {
  const { year, month, day } = useParams();
  const navigate = useNavigate();

  const date = new Date(
    Number(year),
    Number(month),
    Number(day)
  );

  const events = getEvents(date);

  function changeDay(amount) {
    const next = new Date(date);
    next.setDate(next.getDate() + amount);

    navigate(
      `/BigDay/${next.getFullYear()}/${next.getMonth()}/${next.getDate()}`
    );
  }

  return (
    <main className="wrap monthly">
      <Header
        title={`${MONTHS[date.getMonth()]} ${date.getDate()}`}
        year={date.getFullYear()}
        monthly
        onPrevious={() => changeDay(-1)}
        onNext={() => changeDay(1)}
      />

      <section className="card daily-card">
        <h2>
          {date.toLocaleDateString("en-US", {
            weekday: "long"
          })}
        </h2>

        {events.length ? (
          events.map(event => (
            <p key={event.name} className="tag">
              {event.name}
            </p>
          ))
        ) : (
          <p>No calendar events.</p>
        )}

        <Link to={`/BigMonth/${year}/${month}`}>
          Return to Month
        </Link>
      </section>
    </main>
  );
}