// The demo chat: the first entry whose words match gives the answer. Swap replyTo() for the real assistant later.
// Entries with a question are offered as buttons when the chat opens.

export const CHAT_WELCOME = 'Hello! How can we help you?';

const ANSWERS = [
  { question: 'Which exams are covered?', words: /tnpsc|icar|ibps|nabard|\bexams?\b|course|afo|jrf|\bnet\b/i, answer: 'TNPSC (AO, HO and AAO), ICAR (JRF, SRF and NET), IBPS AFO and NABARD. Each one has its own test series.' },
  { question: 'How do I pay?', words: /pay|price|cost|fee|upi|card|refund/i, answer: 'You can pay by UPI, card, net banking or wallet. See the prices in the Test series and courses section.' },
  { question: 'Is there negative marking?', words: /negative|mark|score/i, answer: 'Yes, if the real exam has it. You can read the marking rules before each test.' },
  { words: /rank|leaderboard|private|other students/i, answer: 'You see your rank as soon as you submit a test. Other students cannot see your marks.' },
  { words: /offline|internet|network|signal/i, answer: 'If you lose signal during a test, your answers stay on your device and sync when you reconnect.' },
  { words: /nitrogen|urea|fertili[sz]er/i, answer: 'Urea has 46% nitrogen, the most of the common solid fertilisers. Yellowing that starts on older leaves often points to a nitrogen shortage.' },
  { words: /zinc|khaira/i, answer: 'Khaira disease of rice is caused by zinc deficiency. Zinc sulphate is the usual correction.' },
  { words: /phone|install|app\b|login|sign|password/i, answer: 'It works in your phone’s browser and can be added to your home screen. You sign in with Google or a one-time code.' },
  { words: /^(hi|hello|hey|vanakkam)\b/i, answer: 'Hello! Ask me about the exams, tests, payment or a topic you are studying.' },
];

const NO_ANSWER = 'Sorry, this demo cannot answer that yet. Please ask about exams, payment, marks or fertilisers.';

export const QUICK_QUESTIONS = ANSWERS.filter((a) => a.question).map((a) => a.question);

export const replyTo = (text) => ANSWERS.find((a) => a.words.test(text))?.answer ?? NO_ANSWER;
