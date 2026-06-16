"use client";

import SidebarHeader, { Tab } from "./SidebarHeader";
import SearchView from "./SearchView";
import AskView from "./AskView";

export default function Sidebar({
  tab,
  onTab,
  askSeed,
  askNonce,
}: {
  tab: Tab;
  onTab: (t: Tab) => void;
  askSeed: string | null;
  askNonce: number;
}) {
  return (
    <aside className="flex h-full w-full flex-col bg-panel md:w-[340px] md:shrink-0 md:border-l md:border-edge">
      <SidebarHeader tab={tab} onTab={onTab} />
      <div className="flex-1 overflow-y-auto px-3.5 py-3">
        {tab === "search" ? (
          <SearchView />
        ) : (
          <AskView
            seed={askSeed}
            seedNonce={askNonce}
            onSwitchToSearch={() => onTab("search")}
          />
        )}
      </div>
    </aside>
  );
}
