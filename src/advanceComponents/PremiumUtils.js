import { getPremium } from "../data/premium.js";
const records = getPremium();
const byDate = new Map();
for (const record of records) {
    byDate.set(record.date, (byDate.get(record.date) ?? 0) + record.income);
}
export function premiumForDate(date) {
    const key = `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
    return byDate.get(key) ?? 0;
}
export const formatPremium = value => value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
