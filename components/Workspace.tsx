"use client";

import { useState } from "react";
import EditorPane from "./EditorPane";
import Sidebar from "./Sidebar";
import { Tab } from "./SidebarHeader";

export default function Workspace() {
  const [tab, setTab] = useState<Tab>("ask");
  const [askSeed, setAskSeed] = useState<string | null>(null);
  const [askNonce, setAskNonce] = useState(0);

  const askFromEditor = (q: string) => {
    setTab("ask");
    setAskSeed(q);
    setAskNonce((n) => n + 1);
  };

  return (
    <div className="flex h-screen flex-col">
      {/* 모바일 상단 바 */}
      <header className="flex items-center gap-2 border-b border-edge bg-panel px-4 py-2.5 md:hidden">
        <span className="h-[18px] w-[18px] rounded-[5px] bg-gradient-to-br from-brand to-violet-400" />
        <span className="text-sm font-bold text-ink">Contxt</span>
        <span className="ml-auto text-[11px] text-ink3">프로토타입</span>
      </header>

      <div className="flex min-h-0 flex-1">
        <EditorPane onAsk={askFromEditor} />
        <Sidebar
          tab={tab}
          onTab={setTab}
          askSeed={askSeed}
          askNonce={askNonce}
        />
      </div>
    </div>
  );
}
