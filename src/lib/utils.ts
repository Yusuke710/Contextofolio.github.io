// Base path for GitHub Pages deployment - matches next.config.mjs
export const basePath = '/Contextofolio.github.io';

// Helper to get image path with basePath
export function getImagePath(path: string): string {
  if (path.startsWith('http')) return path;
  return `${basePath}${path}`;
}
