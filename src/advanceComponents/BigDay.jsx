import { Link, useParams } from "react-router-dom";

import {
    MONTHS,
    WEEKDAYS,
    getEvents,
    isToday
} from "./DateUtils";

import { premiumForDate, formatPremium } from "./PremiumUtils";
import Header from "./Header";
import "./BigDay.css";

export default function BigDay() {
    const params = useParams();
    const now = new Date();

    const year = Number(params.year ?? now.getFullYear());
    const month = Number(params.month ?? now.getMonth());
    const day = Number(params.day ?? now.getDate());

    const date = new Date(year, month, day);

    const previous = new Date(year, month, day - 1);
    const next = new Date(year, month, day + 1);

    const events = getEvents(year, month, day);
    const today = isToday(year, month, day);

    function dayPath(value) {
        return `/BigDay/${value.getFullYear()}/${value.getMonth()}/${value.getDate()}`;
    }

    return (
        <main className="daily-page">

            <Header
                label="DAILY CALENDAR | DEVELOPER: SHAHARIAR FAHIM"
                title={`${MONTHS[month]} ${day},`}
                year={year}
                previous={dayPath(previous)}
                next={dayPath(next)}
            />

            <section className="daily-card">

                <div className="daily-date-panel">

                    <span className="daily-weekday">
                        {WEEKDAYS[date.getDay()]}
                    </span>

                    <span className="daily-month">
                        {MONTHS[month]}
                    </span>

                    <strong className="daily-number">
                        {day}
                    </strong>

                    <span className="daily-year">
                        {year}
                    </span>

                    {today && (
                        <span className="daily-today">
                            TODAY
                        </span>
                    )}

                </div>

                <div className="daily-events">

                    <h2>Events & Holidays</h2>
                    <p>Premium: {formatPremium(premiumForDate(date))}</p>

                    {events.length > 0 ? (
                        events.map(event => (
                            <div
                                className="daily-event"
                                key={event}
                            >
                                {event}
                            </div>
                        ))
                    ) : (
                        <p>No scheduled events.</p>
                    )}

                </div>

            </section>

            <nav className="daily-navigation">

                <Link
                    className="calendar-button"
                    to={dayPath(previous)}
                >
                    ← Previous Day
                </Link>

                <Link
                    className="calendar-button"
                    to={`/BigMonth/${year}/${month}`}
                >
                    Monthly Calendar
                </Link>

                <Link
                    className="calendar-button"
                    to={`/FullYear/${year}`}
                >
                    Full Year
                </Link>

                <Link
                    className="calendar-button"
                    to={dayPath(now)}
                >
                    Today
                </Link>

                <Link
                    className="calendar-button"
                    to={dayPath(next)}
                >
                    Next Day →
                </Link>

            </nav>

        </main>
    );
}