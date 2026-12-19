// The addresses of the pages that are not the home page: /?page=ranking, /?page=checkout&item=1&plan=series, /?page=success
const base = () => import.meta.env?.BASE_URL ?? '/';
export const rankingLink = (testId) => `${base()}?page=ranking${testId ? `&test=${encodeURIComponent(testId)}` : ''}`;
export const checkoutLink = (exam, plan) => `${base()}?page=checkout&item=${exam}&plan=${plan}`;
export const privacyLink = () => `${base()}?page=privacy`;
export const successLink = () => `${base()}?page=success`;
