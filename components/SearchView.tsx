"use client";

import { useMemo, useState } from "react";
import { SEARCH_INDEX } from "@/lib/dummy";
import ResultRow from "./ResultRow";
import SourceFilter, { FilterValue } from "./SourceFilter";

export default function SearchView({
  initialQuery = "retry backoff",
}: {
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<FilterValue>("all");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SEARCH_INDEX.filter((r) => {
      const byType = filter === "all" || r.type === filter;
      const byText =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.path.toLowerCase().includes(q) ||
        (r.snippet?.toLowerCase().includes(q) ?? false);
      return byType && byText;
    });
  }, [query, filter]);

  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-2 rounded-lg border border-edge bg-elev px-3 py-2.5">
        <span className="text-ink2">🔍</span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="코드 · 문서 · PR · 티켓 검색"
          className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink3"
        />
      </label>

      <SourceFilter value={filter} onChange={setFilter} />

      {results.length > 0 ? (
        <div className="flex flex-col gap-2">
          {results.map((r) => (
            <ResultRow key={r.id} result={r} />
          ))}
          <div className="py-1 text-center text-xs text-ink3">⋮ 더 보기</div>
        </div>
      ) : (
        <div className="py-8 text-center text-sm text-ink2">
          &ldquo;{query}&rdquo; 에 대한 결과가 없습니다.
        </div>
      )}
    </div>
  );
}
