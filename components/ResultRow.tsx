import { SearchResult, SOURCE_META } from "@/lib/types";

export default function ResultRow({ result }: { result: SearchResult }) {
  const meta = SOURCE_META[result.type];
  return (
    <button
      type="button"
      className="flex w-full items-start gap-3 rounded-lg border border-edge bg-elev px-3 py-2.5 text-left transition-colors hover:bg-elev2"
    >
      <span className="mt-0.5 text-[15px] text-code">{meta.icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-ink">
          {result.title}
        </span>
        <span className="block truncate font-mono text-[11px] text-ink2">
          {result.path}
        </span>
        {result.snippet && (
          <span className="mt-0.5 block truncate text-[11px] text-ink3">
            {result.snippet}
          </span>
        )}
      </span>
      <span className="shrink-0 self-center text-[11px] text-ink3">
        {meta.label} ▸
      </span>
    </button>
  );
}
