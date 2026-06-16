import { Owner } from "@/lib/types";

export default function OwnerCard({
  owner,
  hint,
}: {
  owner: Owner;
  hint?: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-edge bg-elev px-3 py-2.5">
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${owner.tint} text-xs font-bold text-white`}
      >
        {owner.initial}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-semibold text-ink">
          {owner.name}
        </div>
        <div className="truncate text-[11px] text-ink2">
          {hint ?? owner.role}
        </div>
      </div>
      <button
        type="button"
        className="shrink-0 rounded-md bg-brand px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
        onClick={() => alert(`${owner.name} 님에게 현재 맥락을 첨부해 Slack DM을 엽니다 (프로토타입)`)}
      >
        Slack DM
      </button>
    </div>
  );
}
