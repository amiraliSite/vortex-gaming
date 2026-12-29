/** Prefix public assets with the deploy basePath (GitHub Pages) when present. */
export const asset = (p: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${p}`;

export const img = (name: string) => asset(`/img/${name}.webp`);
