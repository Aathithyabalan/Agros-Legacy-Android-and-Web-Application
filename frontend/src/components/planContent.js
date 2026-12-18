// Sample exams and prices. Real prices must come from the server. The discount badge is worked out from price and oldPrice.

export const EXAM_PLANS = [
  { name: 'TNPSC', detail: 'AO, HO and AAO', tone: 'sun', tests: 40, series: { price: 1499, oldPrice: 1999 }, course: { price: 4999, oldPrice: 6999 } },
  { name: 'ICAR', detail: 'JRF, SRF and NET', tone: 'green', tests: 35, series: { price: 1299, oldPrice: 1799 }, course: { price: 4499, oldPrice: 5999 } },
  { name: 'IBPS AFO', detail: 'Agriculture Field Officer', tone: 'blue', tests: 25, series: { price: 999, oldPrice: 1499 }, course: { price: 3499, oldPrice: 4999 } },
  { name: 'NABARD', detail: 'Agriculture papers', tone: 'peach', tests: 30, series: { price: 1199, oldPrice: 1499 }, course: { price: 3999, oldPrice: 4999 } },
];

export const PLANS = {
  series: { tab: 'Test series', noun: 'test series', title: 'test series', months: 6, features: ['Every answer explained', 'See your weak subjects'] },
  course: { tab: 'Full courses', noun: 'course', title: 'full course', months: 12, features: ['Video classes', 'PDF notes for each chapter', 'Ask your doubts in chat'] },
};
