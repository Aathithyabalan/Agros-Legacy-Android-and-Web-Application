// The address of an article: /?article=should-you-guess-in-the-exam. Made from its title, so that
// an address keeps working when articles are added or put in another order.
const base = () => import.meta.env?.BASE_URL ?? '/';
export const slugOf = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const articleLink = (title) => `${base()}?article=${slugOf(title)}`;
export const readArticle = (search) => new URLSearchParams(search).get('article');
