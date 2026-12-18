// The address of a file in public/, e.g. assetUrl('images/logo.png'). It also works when the site is served from a sub-folder.
export const assetUrl = (path) => `${import.meta.env.BASE_URL}${path}`;
