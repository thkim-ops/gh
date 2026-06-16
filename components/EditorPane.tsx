import { EDITOR_FILE } from "@/lib/dummy";

/** 데스크톱에서만 보이는 가짜 IDE 에디터 (CUJ 맥락 재현) */
export default function EditorPane({
  onAsk,
}: {
  onAsk: (q: string) => void;
}) {
  return (
    <section className="hidden flex-1 flex-col bg-app md:flex">
      <div className="border-b border-edge px-4 pt-3">
        <span className="inline-block rounded-t-md bg-elev px-3 py-1 text-[11px] text-ink">
          {EDITOR_FILE.name}
        </span>
      </div>

      <div className="flex-1 overflow-auto p-4 font-mono text-xs leading-6 text-ink2">
        {EDITOR_FILE.lines.map((l) => (
          <div
            key={l.n}
            className={`flex gap-4 rounded px-1 ${
              l.hl ? "bg-[#1d2435]" : ""
            }`}
          >
            <span className="w-6 shrink-0 select-none text-right text-ink3">
              {l.n}
            </span>
            <span className="whitespace-pre text-ink">{l.text}</span>
          </div>
        ))}

        <button
          type="button"
          onClick={() => onAsk(`${EDITOR_FILE.focusFn}() 뭐 하는 거야?`)}
          className="mt-6 rounded-md border border-brandweak bg-brandweak/30 px-3 py-2 font-sans text-xs font-semibold text-brand transition-colors hover:bg-brandweak/60"
        >
          💬 이 함수 질문하기 → Ask
        </button>
        <p className="mt-2 font-sans text-[11px] text-ink3">
          IDE를 떠나지 않고 우측 패널에서 바로 답을 받습니다.
        </p>
      </div>
    </section>
  );
}
