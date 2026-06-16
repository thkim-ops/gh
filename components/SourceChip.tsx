import { SearchResult, SOURCE_META } from "@/lib/types";

export default function SourceChip({ source }: { source: SearchResult }) {
  const meta = SOURCE_META[source.type];
  return (
    <button
      type="button"
      className="group flex w-full items-center gap-2.5 rounded-md border border-edge bg-elev px-2.5 py-2 text-left text-xs transition-colors hover:bg-elev2"
      title={source.snippet ?? source.title}
    >
      <span className="w-5 shrink-0 text-center text-ink2">{meta.icon}</span>
      <span className="flex-1 truncate text-ink">{source.title}</span>
      <span className="font-mono text-[10px] text-ink3">{source.path}</span>
      <span className="shrink-0 text-brand opacity-0 transition-opacity group-hover:opacity-100">
        열기 ▸
      </span>
    </button>
  );
}
