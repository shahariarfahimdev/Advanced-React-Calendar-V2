import test from "node:test";
import assert from "node:assert/strict";
import { getPremium } from "../src/data/premium.js";
import { generateMonthData } from "../src/advanceComponents/DateUtils.js";
import { premiumForDate } from "../src/advanceComponents/PremiumUtils.js";
test("original premium data and January 2023", () => {
 assert.equal(getPremium().length, 891);
 assert.equal(premiumForDate(new Date(2023,0,10)),689);
 assert.equal(generateMonthData(2023,0).monthData.premiumTotal,2293);
 assert.equal(premiumForDate(new Date(2022,0,1)),0);
});
test("all dataset months reconcile without adjacent month leakage", () => {
 const rows=getPremium();
 for(let y=2023;y<=2046;y++) for(let m=0;m<12;m++) {
 const prefix=`${y}-${String(m+1).padStart(2,"0")}-`;
 const expected=rows.filter(r=>r.date.startsWith(prefix)).reduce((sum,r)=>sum+r.income,0);
 const {monthData,allDays}=generateMonthData(y,m);
 assert.equal(monthData.premiumTotal,expected);
 assert.ok(allDays.filter(d=>!d.currentMonth).every(d=>d.premium===0));
 }
});
