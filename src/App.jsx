import { useState } from "react";

import Header from "./advanceComponents/Header";
import FullYear from "./advanceComponents/FullYear";
import BigMonth from "./advanceComponents/BigMonth";
import BigDay from "./advanceComponents/BigDay";
import { months } from "./advanceComponents/DateUtils";

import "./App.css";

export default function App() {
  const [date, setDate] = useState(new Date());
  const [view, setView] = useState("year");

  const year = date.getFullYear();
  const month = date.getMonth();

  function navigate(amount) {
    setDate(previous => {
      const y = previous.getFullYear();
      const m = previous.getMonth();
      const d = previous.getDate();

      if (view === "year") {
        const lastDay = new Date(y + amount, m + 1, 0).getDate();

        return new Date(y + amount, m, Math.min(d, lastDay));
      }

      if (view === "month") {
        return new Date(y, m + amount, 1);
      }

      return new Date(y, m, d + amount);
    });
  }

  function selectMonth(y, m) {
    setDate(new Date(y, m, 1));
    setView("month");
  }

  function selectDay(selectedDate) {
    setDate(selectedDate);
    setView("day");
  }

  function goToToday() {
    setDate(new Date());
  }

  const title =
    view === "year"
      ? `Calendar ${year}`
      : view === "month"
      ? `${months[month]} ${year}`
      : `${months[month]} ${date.getDate()}, ${year}`;

  return (
    <main className="calendar-app">
      <Header
        title={title}
        view={view}
        setView={setView}
        onPrevious={() => navigate(-1)}
        onNext={() => navigate(1)}
        onToday={goToToday}
      />

      {view === "year" && (
        <FullYear
          year={year}
          onSelect={selectMonth}
          onDaySelect={selectDay}
        />
      )}

      {view === "month" && (
        <BigMonth
          year={year}
          month={month}
          onSelect={selectDay}
        />
      )}

      {view === "day" && (
        <BigDay date={date} />
      )}

      <footer>
        CST 3519 · Advanced Web Client Technology
        · Shahariar Fahim
      </footer>
    </main>
  );
}