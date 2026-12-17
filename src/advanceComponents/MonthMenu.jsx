import { useEffect, useState } from "react";
import { MONTHS } from "./DateUtils";
import "./MonthMenu.css";

const modes = ["Long Name", "Short Name", "Numbers", "Short Name + Numbers"];

export default function MonthMenu({ month, onMonthChange, onToday }) {
    const [mode, setMode] = useState(2);
    useEffect(() => { console.log({ $mode: mode }); }, [mode]);
    return (
        <section id="month-menu">
            <div className="display-modes" role="group" aria-label="Display Mode">
                <strong>Display Mode</strong>
                {modes.map((label, index) => (
                    <label key={label}>
                        <input type="radio" name="month-mode" checked={mode === index}
                            onChange={() => setMode(index)} />{label}
                    </label>
                ))}
            </div>
            <div className={`month-options mode-${mode}`}>
                {MONTHS.map((name, index) => (
                    <button key={name} type="button" data-month={index} title={name}
                        aria-label={name} aria-pressed={month === index}
                        className={month === index ? "-selected" : ""}
                        onClick={() => onMonthChange(index)}>
                        {[name, name.slice(0, 3), index + 1, `${name.slice(0, 3)} ${index + 1}`][mode]}
                    </button>
                ))}
                <button type="button" className="today-button" onClick={onToday}>Today</button>
            </div>
        </section>
    );
}
