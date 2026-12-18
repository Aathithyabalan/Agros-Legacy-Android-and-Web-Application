// Sample reviews, in two columns. quote is split so that the marked part can be highlighted: [before, marked, after].
// look is the kind of card: 'photo' (large picture), 'big' (large words) or 'profile' (round picture).

const NAME = 'Student name';

export const REVIEW_COLUMNS = [
  [
    { look: 'photo', tone: 'g', photo: { src: 'images/student-1.webp', width: 460, height: 435 }, name: NAME, exam: 'TNPSC Agricultural Officer', quote: ['I found my weak chapters and studied them again. ', 'Now I feel more confident.', ''] },
    { look: 'big', tone: 'y', photo: { src: 'images/student-5.webp', width: 200, height: 200 }, name: NAME, exam: 'NABARD', quote: ['My internet went off during a test. ', 'My answers were still there', ' when it came back.'] },
    { look: 'profile', tone: 'w', photo: { src: 'images/student-4.webp', width: 200, height: 200 }, name: NAME, exam: 'ICAR JRF', quote: ['The explanations are ', 'short and easy to understand.', ''] },
  ],
  [
    { look: 'profile', tone: 'm', photo: { src: 'images/student-3.webp', width: 200, height: 200 }, name: NAME, exam: 'ICAR NET', quote: ['I read the PDF notes on the bus and ', 'write the test at night.', ''] },
    { look: 'photo', tone: 'b', photo: { src: 'images/student-2.webp', width: 424, height: 442 }, name: NAME, exam: 'TNPSC Horticultural Officer', quote: ['No one sees my marks, so I can ', 'make mistakes and learn.', ''] },
    { look: 'big', tone: 'p', photo: { src: 'images/student-6.webp', width: 200, height: 200 }, name: NAME, exam: 'IBPS AFO', quote: ['I write one test every day. ', 'I am not afraid of the timer now.', ''] },
  ],
];
