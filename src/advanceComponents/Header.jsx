import { Link } from "react-router-dom";

export default function Header({
    label,
    title,
    year,
    previous,
    next
}) {
    return (
        <header className="calendar-header">
            <p className="calendar-label">
                {label}
            </p>

            <div className="calendar-heading">
                <h1>
                    {previous && (
                        <Link
                            to={previous}
                            className="navigation-dot"
                            aria-label="Previous"
                        >
                            ●
                        </Link>
                    )}

                    <span>{title}</span>

                    <em>{year}</em>

                    {next && (
                        <Link
                            to={next}
                            className="navigation-dot"
                            aria-label="Next"
                        >
                            ●
                        </Link>
                    )}
                </h1>

                <div className="leaves" aria-hidden="true">
                    <span>✦</span>
                    <span>♦</span>
                    <span>♠</span>
                </div>
            </div>

            <p className="calendar-quote">
                “Autumn is a second spring when every leaf is a flower.”
                — Albert Camus
            </p>
        </header>
    );
}