export const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/salt-light" : "";

/** Prefix public asset paths with Next.js basePath for static export. */
export function assetPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}
