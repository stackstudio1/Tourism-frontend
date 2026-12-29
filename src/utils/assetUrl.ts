export function assetUrl(path: string): string {
  if (!path || !path.startsWith('/')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${path.slice(1)}`;
}
