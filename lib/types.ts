export type SourceType = "code" | "doc" | "pr" | "ticket";

export interface Owner {
  name: string;
  role: string;
  initial: string;
  /** 아바타 그라데이션 (from-to) */
  tint: string;
}

export interface SearchResult {
  id: string;
  type: SourceType;
  title: string;
  path: string;
  snippet?: string;
}

export interface QAEntry {
  /** 매칭 키워드 (소문자, 부분일치) */
  keywords: string[];
  answer: string;
  sources: SearchResult[];
  owner: Owner;
}

export const SOURCE_META: Record<
  SourceType,
  { label: string; icon: string }
> = {
  code: { label: "코드", icon: "</>" },
  doc: { label: "문서", icon: "📄" },
  pr: { label: "PR", icon: "🔀" },
  ticket: { label: "티켓", icon: "🎫" },
};
