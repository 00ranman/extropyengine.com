import { useEffect, useState } from "react";

const totals = {
  supporters: { path: "/supporter-count.json", key: "count" },
  oneTime: { path: "/onetime-count.json", key: "total_dollars" },
} as const;

// Share one display rule across the ask, homepage and public wall. Never
// prerender a stale count or reveal a smaller count via a partially filled grid.
export function usePublicTotal(kind: keyof typeof totals) {
  const [total, setTotal] = useState<{ value: number; updated?: string } | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    const { path, key } = totals[kind];
    fetch(path, { cache: "no-store", signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const value = data?.[key];
        if (controller.signal.aborted || !Number.isSafeInteger(value) || value < 10) return;
        const updated =
          typeof data.updated === "string" && Number.isFinite(Date.parse(data.updated))
            ? data.updated
            : undefined;
        setTotal({ value, updated });
      })
      .catch(() => {
        // A missed refresh means there is no figure to show.
      });
    return () => controller.abort();
  }, [kind]);
  return total;
}
