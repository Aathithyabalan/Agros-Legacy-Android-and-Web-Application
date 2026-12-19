// The address of a test: /?exam=agriculture-sample. A query works on every host, without any server rule.
//   &try=1                          the same test, but nothing of the attempt is kept on the device
//   &try=1&start=1                  a try that opens at the first question, without the instructions (the phone on the home page)
//   /?preview=agriculture-sample    the test on phones and a tablet, side by side (each one opened with try=1)
export const SAMPLE_EXAM_ID = 'agriculture-sample';
const base = () => import.meta.env?.BASE_URL ?? '/';
export const examLink = (id) => `${base()}?exam=${encodeURIComponent(id)}`;
export const examTryLink = (id) => `${examLink(id)}&try=1`;
export const examLiveLink = (id) => `${examTryLink(id)}&start=1`;
//   &try=1&result=1                 a finished sample attempt, to show the result page without writing the test
export const examResultLink = (id) => `${examTryLink(id)}&result=1`;
export const isSampleResult = (search) => isTry(search) && new URLSearchParams(search).get('result') === '1';
export const readExamId = (search) => new URLSearchParams(search).get('exam');
export const readPreviewId = (search) => new URLSearchParams(search).get('preview');
export const isTry = (search) => new URLSearchParams(search).get('try') === '1';
// Only a try starts by itself: the clock of a real attempt starts with a press
export const isLive = (search) => isTry(search) && new URLSearchParams(search).get('start') === '1';
