// SAMPLE rankings, until the server sends real students and marks. The same input always gives the same list.
import { rankOf, sampleMarks } from './examRank.js';

const FIRST = ['Priya', 'Karthik', 'Divya', 'Arun', 'Meena', 'Suresh', 'Lakshmi', 'Vignesh', 'Anitha', 'Ramesh', 'Kavya', 'Manoj', 'Deepa', 'Santhosh', 'Revathi', 'Gokul', 'Pooja', 'Naveen', 'Swathi', 'Hari'];
const TOWNS = ['Madurai', 'Coimbatore', 'Thanjavur', 'Salem', 'Tirunelveli', 'Erode', 'Trichy', 'Vellore', 'Dindigul', 'Chennai', 'Karur'];
const person = (i) => ({ name: `${FIRST[(i * 7) % FIRST.length]} ${'ABKMRSTV'[(i * 3) % 8]}.`, town: TOWNS[(i * 5) % TOWNS.length] });

// Highest first; equal points share a place
function ranked(rows) {
  const points = rows.map((x) => x.points);
  return [...rows].sort((a, b) => b.points - a.points).map((row) => ({ ...row, rank: rankOf(row.points, points).rank }));
}

// One test: the 199 sample students, and "you" when a finished attempt is given
export function testBoard(max, you) {
  const others = sampleMarks(max).map((points, i) => ({ ...person(i), key: i, points }));
  return ranked(you ? [{ key: 'you', name: 'You', town: 'This device', points: you.marks, you: true }, ...others] : others);
}

export const PERIODS = { week: { label: 'This week', tests: 4 }, month: { label: 'This month', tests: 14 }, all: { label: 'All time', tests: 40 } };

// All tests together: 100 points for a full paper, added over the tests written. exam: the place of an exam in the list, or -1 for all
export function overallBoard(period, exam) {
  const most = PERIODS[period].tests;
  return ranked(Array.from({ length: 60 }, (_, i) => {
    const seed = (i * 37 + (exam + 2) * 11) % 60;
    const tests = Math.max(1, Math.round(most * (0.35 + 0.65 * (((i * 13 + 5) % 60) / 59))));
    const average = 42 + Math.round((seed / 59) * 52);
    return { ...person(i + exam + 1), key: i, tests, average, points: tests * average };
  }));
}

// How many students are in each fifth of the marks
export function spreadOf(rows, max) {
  const bands = [0, 0, 0, 0, 0];
  rows.forEach(({ points }) => { bands[Math.min(4, Math.max(0, Math.floor((points / max) * 5)))] += 1; });
  return bands;
}
