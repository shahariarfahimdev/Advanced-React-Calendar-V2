import { useState } from "react";
import Header from "./Header";
import SmallMonth from "./SmallMonth";
import "./FullYear.css";

export default function FullYear() {
  const [year, setYear] = useState(
    new Date().getFullYear()
  );

  return (
    <main className="wrap yearly">
      <Header
        title="Calendar"
        year={year}
        onPrevious={() => setYear(y => y - 1)}
        onNext={() => setYear(y => y + 1)}
      />

      <section className="year">
        {Array.from({ length: 12 }, (_, month) => (
          <SmallMonth
            key={`${year}-${month}`}
            year={year}
            month={month}
          />
        ))}
      </section>

      <footer>
        Developer: Shahariar Fahim | CST 3519
      </footer>
    </main>
  );
}