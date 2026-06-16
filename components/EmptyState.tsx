import { Owner } from "@/lib/types";
import OwnerCard from "./OwnerCard";

export default function EmptyState({
  query,
  owner,
  onSwitchToSearch,
}: {
  query: string;
  owner: Owner;
  onSwitchToSearch: () => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      {query && (
        <div className="rounded-md border border-edge bg-elev px-3 py-2 text-sm text-ink2">
          최근 질문 · &ldquo;{query}&rdquo;
        </div>
      )}

      <div className="flex flex-col items-center gap-1.5 py-6 text-center">
        <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-warn/10 text-2xl text-warn">
          🙇
        </div>
        <div className="text-[15px] font-semibold text-ink">
          근거를 찾지 못했어요
        </div>
        <div className="text-xs text-ink2">· 인덱싱 23% 진행 중…</div>
        <div className="text-xs text-ink2">· 권한 밖 소스일 수 있어요</div>
      </div>

      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onSwitchToSearch}
          className="w-full rounded-md border border-brandweak bg-transparent py-2 text-sm font-semibold text-brand transition-colors hover:bg-brandweak/40"
        >
          키워드로 검색하기
        </button>
        <OwnerCard owner={owner} hint="추천 담당자 · 최근 커밋" />
      </div>
    </div>
  );
}
