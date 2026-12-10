import { Link, useNavigate, useParams } from "react-router-dom";
import { getNextMonth } from "./DateUtils";
import Header from "./Header";
import Day from "./Day";
import "./BigMonth.css";

export default function BigMonth() {
  const navigate = useNavigate();
  const params = useParams();
  const now = new Date();

  const result = getNextMonth({
    year: Number(params.year ?? now.getFullYear()),
    month: Number(params.month ?? now.getMonth())
  });

  const { monthData, allDays, year } = result;

  function changeMonth(amount) {
    const next = getNextMonth({
      year,
      month: monthData.month + amount
    });

    navigate(
      `/BigMonth/${next.year}/${next.date.getMonth()}`
    );
  }

  function selectDay(date) {
    navigate(
      `/BigDay/${date.getFullYear()}/${date.getMonth()}/${date.getDate()}`
    );
  }

  return (
    <main className="wrap monthly">
      <Header
        title={monthData.name}
        year={year}
        month={monthData.month}
        monthly
        onPrevious={() => changeMonth(-1)}
        onNext={() => changeMonth(1)}
      />

      <section className="card">
        <div className="dow">
          {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map(day => (
            <div key={day}>{day}</div>
          ))}
        </div>

        <div className="grid">
          {allDays.map(item => (
            <Day
              key={item.date.toISOString()}
              item={item}
              onSelect={selectDay}
            />
          ))}
        </div>
      </section>

      <footer>
        U.S. dates shown: {monthData.totalDays} days ·
        {" "}{monthData.weekdays} weekdays ·
        {" "}{monthData.weekendDays} weekend days

        <Link className="year-link" to="/">
          Full Year
        </Link>
      </footer>
    </main>
  );
}