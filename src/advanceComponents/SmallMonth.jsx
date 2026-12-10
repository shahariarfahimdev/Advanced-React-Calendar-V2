import { useNavigate } from "react-router-dom";
import { generateMonthData } from "./DateUtils";
import "./SmallMonth.css";

export default function SmallMonth({ year, month }) {
  const navigate = useNavigate();

  const { monthData, allDays } =
    generateMonthData(year, month);

  return (
    <section className="month">
      <div className="mhead">
        <button
          className="mname month-link"
          onClick={() => navigate(`/BigMonth/${year}/${month}`)}
        >
          {monthData.name}
        </button>
      </div>

      <div className="dow">
        {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
          <div key={i}>{day}</div>
        ))}
      </div>

      <div className="days">
        {allDays.map(item => (
          <span
            key={item.date.toISOString()}
            className={[
              "d",
              item.currentMonth && item.weekend ? "w" : "",
              item.currentMonth && item.today ? "today" : ""
            ].join(" ")}
          >
            {item.currentMonth ? item.day : ""}
          </span>
        ))}
      </div>
    </section>
  );
}