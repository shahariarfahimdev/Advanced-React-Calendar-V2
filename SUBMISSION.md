# CST 3519 — V3 submission

Run `npm.cmd ci` then `npm.cmd run dev` on Windows (use the URL printed by Vite). Run `npm.cmd run lint`, `npm.cmd run build` and `npm.cmd test`.

Open `http://localhost:5173/#/BigMonth/2028/1` for the screenshot. February 2028 starts Tuesday and has 29 days, 21 weekdays and 8 weekend days. Open DevTools Console. The month index is zero-based; visible month numbers are one-based.

For the video, start at `http://localhost:5173/#/BigMonth/2023/0`. Show all four display modes, month selection, previous/next month navigation across December/January, each year through 2030, leap February 2024 and 2028, and Today. The full-year view provides year navigation as well. Upload the actual screenshot and video separately along with `src/advanceComponents/MonthMenu.jsx`, `MonthMenu.css` and the project ZIP.

Date tests passed for all 96 months from 2023 through 2030. Browser rendering, lint and production build are not verified because dependencies were not available in the offline environment. The professor's video was not supplied; styling and console fields are interpreted from the screenshot.

Premium update: demonstrate January 2023 (total $2,293), green premium dates, and daily details. Existing baseline lint/build passed on Windows; rerun after this update. Exact spoken video requirements remain unverified.
