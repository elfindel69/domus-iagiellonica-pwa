/** Routing uses plain #names only, so the site works from any static folder
 *  (GitHub Pages, a Claude artifact) without server rewrites. */
export const eventSlug = (title: string) =>
  title.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
