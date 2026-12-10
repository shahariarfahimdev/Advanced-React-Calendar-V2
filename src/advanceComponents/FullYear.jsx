import SmallMonth from "./SmallMonth";
import "./FullYear.css";

export default function FullYear({
  year,
  onSelect,
  onDaySelect
}) {
  return (
    <section className="full-year">
      {Array.from({ length: 12 }, (_, month) => (
        <SmallMonth
          key={`${year}-${month}`}
          year={year}
          month={month}
          onSelect={onSelect}
          onDaySelect={onDaySelect}
        />
      ))}
    </section>
  );
}