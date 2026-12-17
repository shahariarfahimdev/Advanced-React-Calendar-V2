import { formatPremium } from "./PremiumUtils";
import { Link } from "react-router-dom";

export default function Day({ data }) {
    if (!data.currentMonth) {
        return <div className="month-cell empty-cell" />;
    }

    const classes = [
        "month-cell",
        data.weekend ? "weekend-cell" : "",
        data.today ? "today-cell" : "",
        data.premium > 0 ? "premium-cell" : ""
    ].filter(Boolean).join(" ");

    return (
        <Link
            className={classes}
            to={`/BigDay/${data.year}/${data.month}/${data.day}`}
        >
            <span className="day-number">
                {data.day}
            </span>

            {data.today && (
                <span className="today-label">
                    TODAY
                </span>
            )}

            {data.premium > 0 && <span className="premium-label">{formatPremium(data.premium)}</span>}
            {data.holiday && (
                <span className="holiday-label">
                    {data.holiday}
                </span>
            )}
        </Link>
    );
}