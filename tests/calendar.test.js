import test from 'node:test';
import assert from 'node:assert/strict';
import { generateMonthData, getNextMonth, getPreviousMonth } from '../src/advanceComponents/DateUtils.js';
test('all months 2023–2030: Sunday-first 42 cells and correct date counts', () => {
 for(let y=2023;y<=2030;y++) for(let m=0;m<12;m++) {
  const {monthData:d,allDays:a}=generateMonthData(y,m);
  assert.equal(a.length,42); assert.equal(a[0].date.getDay(),0);
  assert.equal(a.filter(x=>x.currentMonth).length,new Date(y,m+1,0).getDate());
  assert.equal(d.weekdays+d.weekendDays,d.daysInMonth);
 }
});
test('February 2028 and rollover',()=>{
 const {monthData:d}=generateMonthData(2028,1);
 assert.equal(d.firstDay,2); assert.equal(d.daysInMonth,29); assert.equal(d.weekdays,21); assert.equal(d.weekendDays,8);
 assert.equal(getNextMonth({year:2027,month:11}).year,2028);
 assert.equal(getNextMonth({year:2027,month:11}).month,0);
 assert.equal(getPreviousMonth({year:2028,month:0}).month,11);
});
