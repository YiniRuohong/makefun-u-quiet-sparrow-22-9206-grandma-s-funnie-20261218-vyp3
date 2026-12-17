// Tiny formatting helpers, kept separate so main.ts stays about the entry.
export function countLabel(length: number): string {
  return `${length} character${length === 1 ? "" : "s"}`;
}

export function shortPath(path: string, keep = 24): string {
  return path.length <= keep * 2
    ? path
    : `...${path.slice(-keep)}`;
}

export function wrote(length: number, path: string): string {
  return `wrote ${countLabel(length)} to ${shortPath(path)}`;
}