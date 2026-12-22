// assetUrl returns the URL of a file in public/, taking the build's base path
// into account (the guide preview is served from a subpath on GitHub Pages).
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}
