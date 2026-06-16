import { SourceType, SOURCE_META } from "@/lib/types";

export type FilterValue = SourceType | "all";

const ORDER: FilterValue[] = ["all", "code", "doc", "pr", "ticket"];

export default function SourceFilter({
  value,
  onChange,
}: {
  value: FilterValue;
  onChange: (v: FilterValue) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {ORDER.map((v) => {
        const label = v === "all" ? "전체" : SOURCE_META[v].label;
        const on = v === value;
        return (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={`rounded-full border px-3 py-1 text-[11px] transition-colors ${
              on
                ? "border-brand bg-brandweak text-brand"
                : "border-edge bg-elev text-ink2 hover:text-ink"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
