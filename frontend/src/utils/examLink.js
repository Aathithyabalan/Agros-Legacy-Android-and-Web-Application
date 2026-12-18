// The address of a test: /?exam=agriculture-sample. A query works on every host, without any server rule.
//   &try=1                          the same test, but nothing of the attempt is kept on the device
//   /?preview=agriculture-sample    the test on phones and a tablet, side by side (each one opened with try=1)
export const SAMPLE_EXAM_ID = 'agriculture-sample';
const base = () => import.meta.env?.BASE_URL ?? '/';
export const examLink = (id) => `${base()}?exam=${encodeURIComponent(id)}`;
export const examTryLink = (id) => `${examLink(id)}&try=1`;
export const readExamId = (search) => new URLSearchParams(search).get('exam');
export const readPreviewId = (search) => new URLSearchParams(search).get('preview');
export const isTry = (search) => new URLSearchParams(search).get('try') === '1';
