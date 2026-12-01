"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";
import type { ClickCounts } from "@/lib/clicks";

// 클릭 수는 늘어나기만 하므로, 늦게 도착한 응답이 최신 값을 덮어쓰지 않도록
// 항상 더 큰 값을 남긴다.
function mergeCounts(current: ClickCounts, incoming: ClickCounts) {
  const merged = { ...current };
  for (const [id, count] of Object.entries(incoming)) {
    merged[id] = Math.max(merged[id] ?? 0, count);
  }
  return merged;
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<ClickCounts>({});

  useEffect(() => {
    const controller = new AbortController();

    requestJson<ClickCounts>("/api/clicks", {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((incoming) =>
        setCounts((current) => mergeCounts(current, incoming)),
      )
      .catch((error) => {
        if (!controller.signal.aborted) {
          console.error("클릭 수 조회 실패", error);
        }
      });

    return () => controller.abort();
  }, []);

  async function recordClick(id: string) {
    try {
      const { count } = await requestJson<{ count: number }>(
        `/api/clicks/${encodeURIComponent(id)}`,
        // keepalive: 페이지를 벗어나도 요청이 끝까지 전송된다.
        { method: "POST", keepalive: true },
      );
      setCounts((current) => mergeCounts(current, { [id]: count }));
    } catch (error) {
      console.error("클릭 수 저장 실패", error);
    }
  }

  return (
    <ul className="flex w-full flex-col gap-4">
      {links.map(({ id, title, url }) => (
        <li key={id}>
          <LinkCard
            title={title}
            url={url}
            count={counts[id] ?? 0}
            onVisit={() => recordClick(id)}
          />
        </li>
      ))}
    </ul>
  );
}
