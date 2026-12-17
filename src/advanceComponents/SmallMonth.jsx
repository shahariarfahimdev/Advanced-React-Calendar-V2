import { formatPremium } from "./PremiumUtils";
import { Link } from "react-router-dom";

import {
    MONTHS,
    generateMonthData
} from "./DateUtils";

import "./SmallMonth.css";

export default function SmallMonth({ year, month }) {
    const { allDays } = generateMonthData(year, month);

    return (
        <article className="small-month">

            <Link
                className="small-month-title"
                to={`/BigMonth/${year}/${month}`}
            >
                {MONTHS[month]}
            </Link>

            <div className="small-month-weekdays">
                {["S", "M", "T", "W", "T", "F", "S"].map(
                    (day, index) => (
                        <span key={index}>{day}</span>
                    )
                )}
            </div>

            <div className="small-month-grid">

                {allDays.map(data => {
                    if (!data.currentMonth) {
                        return (
                            <span key={data.date.getTime()} />
                        );
                    }

                    return (
                        <Link
                            key={data.date.getTime()}
                            to={`/BigDay/${year}/${month}/${data.day}`}
                            className={[
                                "small-day",
                                data.weekend ? "small-weekend" : "",
                                data.today ? "small-today" : "",
                                data.premium > 0 ? "small-premium" : ""
                            ].filter(Boolean).join(" ")}
                            title={[data.today ? "Today" : data.holiday, data.premium > 0 ? formatPremium(data.premium) : ""].filter(Boolean).join(" · ")}
                        >
                            {data.day}
                        </Link>
                    );
                })}

            </div>

        </article>
    );
}