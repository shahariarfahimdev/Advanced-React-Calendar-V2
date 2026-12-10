# Advanced React Calendar V2

An interactive, autumn-themed calendar developed for CST 3519 — Advanced Web Client Technology at New York City College of Technology (CUNY).

![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E)
![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF)
![Deployment](https://github.com/shahariarfahimdev/Advanced-React-Calendar-V2/actions/workflows/deploy.yml/badge.svg)

## Live Application

[Launch Advanced React Calendar V2](https://shahariarfahimdev.github.io/Advanced-React-Calendar-V2/)

## Overview

Version 2 implements a classic autumn-inspired calendar interface based on the CST 3519 instructional demonstrations, featuring cream backgrounds, serif typography, seasonal illustrations and interactive calendar navigation.

## Features

- Dynamic yearly calendar with 12 months
- Interactive monthly calendar
- Individual daily calendar view
- Sunday-first calendar layout
- 42-cell monthly calendar generation
- Previous and next month navigation
- Automatic year rollover
- Leap-year support
- Current date highlighting
- Weekend highlighting
- U.S. holiday and seasonal events
- Monthly weekday and weekend statistics
- Responsive layout
- React Router navigation
- Automated GitHub Pages deployment

## Date Functions

| Function | Purpose |
|---|---|
| generateMonthData() | Generates monthly calendar data |
| getNextMonth() | Handles month navigation and year rollover |
| getStringDate() | Formats dates as YYYY-MM-DD |
| getEvents() | Generates holiday and calendar events |

## Technologies

- React
- JavaScript ES6+
- React Router DOM
- HTML5
- CSS3
- Vite
- ESLint
- GitHub Actions
- GitHub Pages

## Project Structure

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
    │   ├── SmallMonth.jsx
    │   └── SmallMonth.css
    ├── App.jsx
    ├── App.css
    ├── index.css
    └── main.jsx

## Local Installation

    git clone https://github.com/shahariarfahimdev/Advanced-React-Calendar-V2.git
    cd Advanced-React-Calendar-V2
    npm install
    npm run dev

## Build and Validation

    npm run lint
    npm run build
    npm audit

## Deployment

GitHub Actions automatically builds and deploys the application to GitHub Pages whenever changes are pushed to the main branch.

## Previous Version

[Advanced React Calendar V1](https://github.com/shahariarfahimdev/Advanced-React-Calendar)

V1 is maintained separately from V2.

## Academic Information

- Institution: New York City College of Technology (CUNY)
- Course: CST 3519 — Advanced Web Client Technology
- Semester: Fall 2026
- Project: 008 React.js
- Developer: Shahariar Fahim

## Developer

**Shahariar Fahim**

Computer Systems Technology — Software Development

[GitHub Profile](https://github.com/shahariarfahimdev)

---

Developed as part of the CST 3519 React.js laboratory assignment.
