import { Owner, QAEntry, SearchResult } from "./types";

export const OWNERS: Record<string, Owner> = {
  sujin: {
    name: "이수진",
    role: "Platform · 최근 수정",
    initial: "이",
    tint: "from-amber-500 to-red-500",
  },
  jihun: {
    name: "박지훈",
    role: "Backend · 최근 커밋",
    initial: "박",
    tint: "from-sky-500 to-indigo-500",
  },
};

/** F1 통합 검색용 더미 인덱스 */
export const SEARCH_INDEX: SearchResult[] = [
  {
    id: "c1",
    type: "code",
    title: "calcRetryBackoff()",
    path: "src/retry.ts:45",
    snippet: "return base * 2 ** attempt;",
  },
  {
    id: "d1",
    type: "doc",
    title: "재시도 정책 가이드",
    path: "Confluence · Backend",
    snippet: "지수 백오프 · 최대 5회 · 지터(jitter) 권장",
  },
  {
    id: "p1",
    type: "pr",
    title: "Add exponential backoff",
    path: "PR #482 · merged",
    snippet: "간헐적 타임아웃 대응으로 백오프 도입",
  },
  {
    id: "t1",
    type: "ticket",
    title: "간헐적 타임아웃 대응",
    path: "JIRA-231",
    snippet: "결제 게이트웨이 호출 시 5xx 산발 발생",
  },
  {
    id: "c2",
    type: "code",
    title: "httpClient.request()",
    path: "src/http.ts:88",
    snippet: "calcRetryBackoff()를 호출해 재시도",
  },
  {
    id: "d2",
    type: "doc",
    title: "결제 모듈 아키텍처",
    path: "Confluence · Payments",
    snippet: "PG 연동 · 멱등키 · 재시도 흐름",
  },
];

/** F2 RAG Q&A용 더미 답변 (키워드 매칭) */
export const QA_BANK: QAEntry[] = [
  {
    keywords: ["retry", "backoff", "재시도", "calcretrybackoff", "백오프", "함수"],
    answer:
      "calcRetryBackoff() 는 실패한 요청의 재시도 간격을 지수적으로 늘립니다 (base × 2^attempt). PR #482에서 결제 게이트웨이의 간헐적 타임아웃 대응으로 추가됐고, 사내 '재시도 정책' 위키 기준 최대 5회까지 지터를 적용합니다.",
    sources: [
      SEARCH_INDEX[0],
      SEARCH_INDEX[1],
      SEARCH_INDEX[2],
    ],
    owner: OWNERS.sujin,
  },
  {
    keywords: ["timeout", "타임아웃", "5xx", "에러", "결제 에러"],
    answer:
      "간헐적 타임아웃은 결제 게이트웨이(PG)의 5xx 산발 응답이 원인으로 추적됐습니다 (JIRA-231). 현재는 httpClient.request() 가 calcRetryBackoff() 기반으로 재시도하여 대부분 흡수합니다.",
    sources: [SEARCH_INDEX[3], SEARCH_INDEX[4]],
    owner: OWNERS.sujin,
  },
];

/** 근거를 못 찾는 질문일 때 추천할 담당자 (Empty 폴백) */
export const FALLBACK_OWNER = OWNERS.jihun;

/** 에디터에 표시할 더미 코드 */
export const EDITOR_FILE = {
  name: "retry.ts",
  lines: [
    { n: 44, text: "function calcRetryBackoff(attempt: number) {", hl: false },
    { n: 45, text: "  return base * 2 ** attempt;", hl: true },
    { n: 46, text: "}", hl: false },
    { n: 47, text: "", hl: false },
    { n: 48, text: "// 호출부: httpClient.request()", hl: false },
  ],
  focusFn: "calcRetryBackoff",
};
