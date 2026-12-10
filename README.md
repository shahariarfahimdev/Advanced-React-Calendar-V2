# Advanced React Calendar V2

A responsive, dark-themed calendar built with React and Vite, featuring interactive year, month and day views.

**[Live demo](https://shahariarfahimdev.github.io/Advanced-React-Calendar-V2/)** · **[Original version](https://github.com/shahariarfahimdev/Advanced-React-Calendar)**

**Developer:** Shahariar Fahim  
**Course:** CST 3519 — Advanced Web Client Technology, NYC College of Technology (CUNY)

## Features

- Year view: 12 months in a responsive grid, four columns on wide screens.
- Month view: detailed Sunday-first calendar with previous/next navigation.
- Day view: selected date and a 24-hour visual schedule.
- Dynamic date generation, leap-year handling and automatic month/year transitions.
- Today button, current-date highlighting and weekend styling.
- Reusable React components and state-driven view switching.
- Dark interface with responsive layouts.

The daily schedule is display-only. Event editing, holiday labels and calendar synchronization are not implemented in V2.

## Technology

React 19 · JavaScript (JSX) · Vite · CSS · GitHub Pages

## Run locally

```bash
git clone https://github.com/shahariarfahimdev/Advanced-React-Calendar-V2.git
cd Advanced-React-Calendar-V2
npm install
npm run dev
```

Open the URL printed by Vite. On Windows PowerShell, use `npm.cmd` if script execution is restricted.

## Build and deploy

```bash
npm run lint
npm run build
npm run preview
npm run deploy
```

The Vite base path is `/Advanced-React-Calendar-V2/`. The deploy script publishes `dist` to the `gh-pages` branch; configure GitHub Pages to serve that branch.

## Project structure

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
├── App.css
├── index.css
└── main.jsx
```

## Author

**Shahariar Fahim** — Software Development student at NYC College of Technology (CUNY).

[GitHub profile](https://github.com/shahariarfahimdev) · [Project portfolio](https://github.com/shahariarfahimdev/ShahariarFahimDev-Studio)
