import "./MonthMenu.css";

const months = [
    "January", "February", "March",
    "April", "May", "June",
    "July", "August", "September",
    "October", "November", "December"
];

export default function MonthMenu({
    month,
    onMonthChange,
    onToday
}) {
    return (
        <section id="month-menu">
            {months.map((name, index) => (
                <div
                    key={index}
                    data-month={index}
                    className={month === index ? "-selected" : ""}
                    role="button"
                    tabIndex={0}
                    onClick={() => onMonthChange(index)}
                    onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            onMonthChange(index);
                        }
                    }}
                >
                    {name}
                </div>
            ))}

            <div
                className="today-button"
                role="button"
                tabIndex={0}
                onClick={onToday}
                onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        onToday();
                    }
                }}
            >
                Today
            </div>
        </section>
    );
}