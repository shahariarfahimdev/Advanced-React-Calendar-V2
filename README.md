# Advanced React Calendar

A responsive, interactive calendar built with **React, Vite, and React Router**. Browse an entire year at a glance, open a detailed month grid, and inspect individual dates.

**Developer:** Shahariar Fahim  
**Course:** CST 3519 — Advanced Web Client Technology, NYC College of Technology (CUNY)

## Features

- **Year view:** All 12 months arranged in a responsive grid, with controls to move between years.
- **Month view:** Larger calendar layout, previous/next month navigation, and highlighted events.
- **Day view:** Open an individual date from the calendar.
- **Today highlighting:** The current date and month are visually distinguished.
- **Responsive design:** Autumn-inspired colors and layouts for desktop and smaller screens.
- **Date utilities:** Shared date-checking logic for consistent highlighting.

> **Note:** The holiday/event labels currently cover selected dates in **2026**. They are not a comprehensive holiday database for other years.

## Tech Stack

- React
- JavaScript (JSX)
- React Router
- Vite
- CSS

## Run Locally

You will need Node.js and npm installed.

```bash
git clone https://github.com/shahariarfahimdev/Advanced-React-Calendar.git
cd Advanced-React-Calendar
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal (typically `http://localhost:5173/`).

### Quality Checks

```bash
npm run build
npm run lint
```

## Using the Calendar

1. On the **year view**, click a month heading to open its detailed grid.
2. Use the month navigation buttons to move between months.
3. Click a date to open the individual **day view**.
4. Use **Back to Calendar** or **Back to Full Calendar** to return.

## Project Structure

```text
src/
├── advanceComponents/
│   ├── BigDay.jsx
│   ├── BigMonth.jsx
│   ├── BigMonth.css
│   ├── DateUtils.js
│   ├── Day.jsx
│   ├── FullYear.jsx
│   ├── FullYear.css
│   ├── Header.jsx
│   └── SmallMonth.jsx
├── App.jsx
├── main.jsx
└── index.css
public/
└── date-function.js
```

## Screenshots

You can add screenshots of the year and month views to this README as the project evolves.

## Author

**Shahariar Fahim** — Software Development student at NYC College of Technology (CUNY).

GitHub: [@shahariarfahimdev](https://github.com/shahariarfahimdev)

---

Built as a React calendar project for CST 3519.

## Portfolio navigation

**Featured project · Project 4 of 27.** React calendar with reusable views and routing.

[Browse projects in recommended order](https://github.com/shahariarfahimdev/ShahariarFahimDev-Studio#project-index--recommended-viewing-order).
