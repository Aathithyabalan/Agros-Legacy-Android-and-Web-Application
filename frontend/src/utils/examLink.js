// The address of a test: /?exam=agriculture-sample. A query works on every host, without any server rule.
export const SAMPLE_EXAM_ID = 'agriculture-sample';
export const examLink = (id) => `${import.meta.env.BASE_URL}?exam=${encodeURIComponent(id)}`;
export const readExamId = (search) => new URLSearchParams(search).get('exam');
