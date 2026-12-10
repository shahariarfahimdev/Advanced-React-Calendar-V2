import SmallMonth from "./SmallMonth";
import "./FullYear.css";

export default function FullYear({ year, onSelect }) {
  return (
    <section className="year-grid">
      {Array.from({ length: 12 }, (_, month) => (
        <SmallMonth
          key={`${year}-${month}`}
          year={year}
          month={month}
          onSelect={() => onSelect(year, month)}
        />
      ))}
    </section>
  );
}