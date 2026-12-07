import type { ClassifiedPR, SortMode } from "../types";

export const SORT_OPTIONS: Array<{ value: SortMode; label: string }> = [
  { value: "updated", label: "Updated" },
  { value: "score", label: "Merge likelihood" },
  { value: "created", label: "Oldest created" },
];

/** Parse the `sort` URL param. "1" is the legacy value for score sorting. */
export function parseSortMode(raw: string): SortMode {
  if (raw === "score" || raw === "1") return "score";
  if (raw === "created") return "created";
  return "updated";
}

export function comparePRs(mode: SortMode): (a: ClassifiedPR, b: ClassifiedPR) => number {
  switch (mode) {
    case "score":
      return (a, b) => (b.mergeScore ?? 0) - (a.mergeScore ?? 0);
    case "created":
      return (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    case "updated":
      return (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
  }
}
