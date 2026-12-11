import {
    Link,
    useNavigate,
    useParams
} from "react-router-dom";

import Header from "./Header";
import SmallMonth from "./SmallMonth";
import { MONTHS } from "./DateUtils";

import "./FullYear.css";

export default function FullYear() {
    const { year: selectedYear } = useParams();
    const navigate = useNavigate();

    const today = new Date();

    const year = Number(
        selectedYear ?? today.getFullYear()
    );

    const years = Array.from(
        { length: 8 },
        (_, index) => 2023 + index
    );

    return (
        <main className="year-page">

            <Header
                label="YEAR AT A GLANCE | DEVELOPER: SHAHARIAR FAHIM"
                title="Calendar"
                year={year}
                previous={`/FullYear/${year - 1}`}
                next={`/FullYear/${year + 1}`}
            />

            <div className="year-toolbar">

                <div className="year-options">
                    {years.map(value => (
                        <button
                            key={value}
                            className={
                                year === value ? "active-year" : ""
                            }
                            onClick={() =>
                                navigate(`/FullYear/${value}`)
                            }
                        >
                            {value}
                        </button>
                    ))}
                </div>

                <Link
                    className="calendar-button"
                    to={`/BigMonth/${today.getFullYear()}/${today.getMonth()}`}
                >
                    Today
                </Link>

            </div>

            <section className="year-grid">
                {MONTHS.map((_, month) => (
                    <SmallMonth
                        key={month}
                        year={year}
                        month={month}
                    />
                ))}
            </section>

            <footer className="year-footer">
                Developer: Shahariar Fahim | CST 3519
            </footer>

        </main>
    );
}