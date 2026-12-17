import { useEffect } from "react";
import {
    Link,
    useNavigate,
    useParams
} from "react-router-dom";

import {
    MONTHS,
    generateMonthData
} from "./DateUtils";

import { formatPremium } from "./PremiumUtils";
import Header from "./Header";
import MonthMenu from "./MonthMenu";
import Day from "./Day";

import "./BigMonth.css";

export default function BigMonth() {
    const params = useParams();
    const navigate = useNavigate();

    const now = new Date();

    const requestedYear = Number(params.year ?? now.getFullYear());
    const requestedMonth = Number(params.month ?? now.getMonth());
    const date = new Date(Number.isInteger(requestedYear) && requestedYear >= 100 && requestedYear <= 9999 ? requestedYear : now.getFullYear(), Number.isInteger(requestedMonth) && Math.abs(requestedMonth) < 1200 ? requestedMonth : now.getMonth(), 1);
    const year = date.getFullYear();
    const month = date.getMonth();

    const { monthData, allDays } = generateMonthData(
        year,
        month
    );

    useEffect(() => {
        console.log({ $month: month, $eMonth: month + 1, mYear: year,
            monthInfo: generateMonthData(year, month).monthData });
    }, [year, month]);

    const previous = new Date(year, month - 1, 1);
    const next = new Date(year, month + 1, 1);

    function changeMonth(index) {
        navigate(`/BigMonth/${year}/${index}`);
    }

    function goToday() {
        const today = new Date();

        navigate(
            `/BigMonth/${today.getFullYear()}/${today.getMonth()}`
        );
    }

    return (
        <main className="monthly-page">

            <Header
                label={`MONTHLY CALENDAR | DEVELOPER: SHAHARIAR FAHIM | MONTH INDEX: ${month}`}
                title={MONTHS[month]}
                year={year}
                previous={`/BigMonth/${previous.getFullYear()}/${previous.getMonth()}`}
                next={`/BigMonth/${next.getFullYear()}/${next.getMonth()}`}
            />

            <div className="month-controls">
                <p className="calendar-quote">“Autumn is a second spring when every leaf is a flower.” — Albert Camus</p>
            <MonthMenu
                month={month}
                onMonthChange={changeMonth}
                onToday={goToday}
            />
            </div>

            <section className="monthly-card">

                <div className="month-weekdays">
                    {[
                        "SUN", "MON", "TUE", "WED",
                        "THU", "FRI", "SAT"
                    ].map(day => (
                        <div key={day}>{day}</div>
                    ))}
                </div>

                <div className="month-grid">
                    {allDays.map(data => (
                        <Day
                            key={data.date.getTime()}
                            data={data}
                        />
                    ))}
                </div>

            </section>

            <footer className="monthly-footer">
                <strong className="premium-label">Premium total: {formatPremium(monthData.premiumTotal)}</strong>

                <span>
                    U.S. dates shown: {monthData.daysInMonth} days
                    {" · "}
                    {monthData.weekdays} weekdays
                    {" · "}
                    {monthData.weekendDays} weekend days
                </span>

                <Link
                    className="calendar-button"
                    to={`/FullYear/${year}`}
                >
                    ← Full Year
                </Link>

            </footer>

        </main>
    );
}