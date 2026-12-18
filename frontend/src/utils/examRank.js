// The student's place in a test: one more than the number of students with better marks, so equal marks share a place.
export function rankOf(marks, others) {
  const better = others.filter((m) => m > marks).length;
  const below = others.filter((m) => m < marks).length;
  return { rank: better + 1, total: others.length + 1, betterThan: others.length ? Math.floor((below / others.length) * 100) : 0 };
}

// SAMPLE marks of 199 other students, until the server sends the real ones: from a tenth to nine tenths of the marks
export const sampleMarks = (max) => Array.from({ length: 199 }, (_, i) => Math.round(max * (0.1 + 0.8 * ((i + 0.5) / 199)) * 4) / 4);
