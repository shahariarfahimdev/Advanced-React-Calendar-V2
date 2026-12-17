import {
    Link,
    useNavigate,
    useParams
} from "react-router-dom";

import {
    MONTHS,
    generateMonthData
} from "./DateUtils";

import Header from "./Header";
import MonthMenu from "./MonthMenu";
import Day from "./Day";

import "./BigMonth.css";

export default function BigMonth() {
    const params = useParams();
    const navigate = useNavigate();

    const now = new Date();

    const year = Number(params.year ?? now.getFullYear());
    const month = Number(params.month ?? now.getMonth());

    const { monthData, allDays } = generateMonthData(
        year,
        month
    );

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

            <MonthMenu
                month={month}
                onMonthChange={changeMonth}
                onToday={goToday}
            />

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