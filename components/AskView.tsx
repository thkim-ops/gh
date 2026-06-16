"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { QA_BANK, FALLBACK_OWNER } from "@/lib/dummy";
import { QAEntry } from "@/lib/types";
import SourceChip from "./SourceChip";
import OwnerCard from "./OwnerCard";
import EmptyState from "./EmptyState";

type Status = "idle" | "thinking" | "streaming" | "empty";

function match(q: string): QAEntry | null {
  const s = q.trim().toLowerCase();
  if (!s) return null;
  return (
    QA_BANK.find((e) => e.keywords.some((k) => s.includes(k))) ?? null
  );
}

export default function AskView({
  seed,
  seedNonce = 0,
  onSwitchToSearch,
}: {
  seed: string | null;
  seedNonce?: number;
  onSwitchToSearch: () => void;
}) {
  const [input, setInput] = useState("");
  const [asked, setAsked] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [entry, setEntry] = useState<QAEntry | null>(null);
  const [shown, setShown] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const run = useCallback((q: string) => {
    clearTimers();
    const question = q.trim();
    if (!question) return;
    setAsked(question);
    setStatus("thinking");
    setEntry(null);
    setShown("");

    const found = match(question);
    // "첫 답변 ≤ 5초" 시뮬레이션: 0.8s 사고 후 응답
    timers.current.push(
      setTimeout(() => {
        if (!found) {
          setStatus("empty");
          return;
        }
        setEntry(found);
        setStatus("streaming");
        // 글자 단위 스트리밍
        let i = 0;
        const step = () => {
          i += 2;
          setShown(found.answer.slice(0, i));
          if (i < found.answer.length) {
            timers.current.push(setTimeout(step, 16));
          } else {
            setStatus("idle");
          }
        };
        step();
      }, 800)
    );
  }, []);

  // 에디터에서 전달된 seed 자동 질의
  useEffect(() => {
    if (seed) {
      setInput(seed);
      run(seed);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seed, seedNonce]);

  useEffect(() => () => clearTimers(), []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    run(input);
  };

  return (
    <div className="flex flex-col gap-3">
      <form
        onSubmit={submit}
        className="flex items-center gap-2 rounded-lg border border-edge bg-elev px-3 py-2.5"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="이 함수 뭐 하는 거야?"
          className="flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink3"
        />
        <button type="submit" className="text-[11px] text-ink3 hover:text-brand">
          ⏎
        </button>
      </form>

      {status === "idle" && !entry && (
        <p className="px-1 py-6 text-center text-sm text-ink3">
          코드·위키·PR을 근거로 답합니다. 모든 답변엔 출처가 붙어요.
        </p>
      )}

      {status === "thinking" && (
        <div className="flex items-center gap-2 px-1 py-4 text-sm text-ink2">
          <span className="cursor-blink" /> 근거 찾는 중…
        </div>
      )}

      {status === "empty" ? (
        <EmptyState
          query={asked}
          owner={FALLBACK_OWNER}
          onSwitchToSearch={onSwitchToSearch}
        />
      ) : (
        entry && (
          <>
            <div>
              <span className="mb-1.5 block text-[11px] uppercase tracking-wide text-ink3">
                답변
              </span>
              <p
                className={`text-sm leading-relaxed text-ink ${
                  status === "streaming" ? "cursor-blink" : ""
                }`}
              >
                {shown}
              </p>
            </div>

            {status === "idle" && (
              <>
                <div className="flex flex-col gap-1.5">
                  <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-wide text-ink3">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    출처
                  </span>
                  {entry.sources.map((s) => (
                    <SourceChip key={s.id} source={s} />
                  ))}
                </div>
                <OwnerCard owner={entry.owner} />
                <button
                  type="button"
                  className="py-1 text-left text-sm text-ink3 hover:text-ink2"
                >
                  + 후속 질문…
                </button>
              </>
            )}
          </>
        )
      )}
    </div>
  );
}
