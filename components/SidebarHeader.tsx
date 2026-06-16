export type Tab = "search" | "ask";

export default function SidebarHeader({
  tab,
  onTab,
}: {
  tab: Tab;
  onTab: (t: Tab) => void;
}) {
  return (
    <div className="flex items-center gap-2 border-b border-edge px-3.5 py-3">
      <span className="h-[18px] w-[18px] rounded-[5px] bg-gradient-to-br from-brand to-violet-400" />
      <span className="text-sm font-bold text-ink">Contxt</span>

      <div className="ml-auto flex rounded-md bg-elev p-0.5">
        {(["search", "ask"] as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => onTab(t)}
            className={`rounded px-2.5 py-1 text-[11px] capitalize transition-colors ${
              tab === t
                ? "bg-brand font-semibold text-white"
                : "text-ink2 hover:text-ink"
            }`}
          >
            {t === "search" ? "Search" : "Ask"}
          </button>
        ))}
      </div>
      <span className="ml-1 text-sm text-ink3">⚙</span>
    </div>
  );
}
