// En production le site vit sous /portfolio (GitHub Pages) : les fichiers de public/ doivent porter ce préfixe.
export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (path: string) => `${base}${path.startsWith("/") ? path : `/${path}`}`;
export const SITE_URL = "https://presso30.github.io/portfolio/";
