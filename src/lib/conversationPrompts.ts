export type RoomLanguage =
  | "JP"
  | "EN"
  | "KR"
  | "CH"
  | "VN"
  | "TH"
  | "FR"
  | "ES"
  | "DE"
  | "PT"
  | "IT";

type PromptItem = {
  id: string;
  title: string;
  prompt: string;
};

const COMMON_PROMPTS: PromptItem[] = [
  {
    id: "daily-1",
    title: "가볍게 시작하기",
    prompt: "오늘 있었던 일 중 하나만 가볍게 이야기해볼까요?",
  },
  {
    id: "daily-2",
    title: "지금 기분",
    prompt: "지금 기분을 한 단어로 말하면 뭐가 떠오르나요?",
  },
  {
    id: "daily-3",
    title: "요즘 빠진 것",
    prompt: "요즘 가장 자주 생각나는 취미나 관심사가 있나요?",
  },
  {
    id: "daily-4",
    title: "오늘의 한 끼",
    prompt: "오늘 먹은 것 중 가장 기억에 남는 음식은 뭐였나요?",
  },
  {
    id: "daily-5",
    title: "가보고 싶은 곳",
    prompt: "지금 당장 떠날 수 있다면 어디로 가고 싶나요?",
  },
  {
    id: "daily-6",
    title: "작은 추천",
    prompt: "최근에 다른 사람에게 추천하고 싶은 게 하나 있다면요?",
  },
  {
    id: "daily-7",
    title: "이번 주 계획",
    prompt: "이번 주에 꼭 하고 싶은 일이 하나 있나요?",
  },
  {
    id: "daily-8",
    title: "좋아하는 루틴",
    prompt: "하루 중 가장 좋아하는 시간대나 루틴이 있나요?",
  },
];

const LANGUAGE_HINTS: Record<RoomLanguage, string> = {
  JP: "짧게라도 일본어로 먼저 말해보고, 막히면 한국어로 덧붙여도 괜찮아요.",
  EN: "완벽한 문장보다, 떠오르는 단어부터 영어로 툭 던져보세요.",
  KR: "편하게 한국어로 말하면서 표현을 자연스럽게 익혀보세요.",
  CH: "짧은 중국어 표현 하나만 먼저 말해도 흐름이 살아나요.",
  VN: "베트남어 단어 하나라도 먼저 꺼내보면 대화가 쉽게 이어져요.",
  TH: "태국어 표현이 하나 떠오르면 그걸로 시작해도 충분해요.",
  FR: "프랑스어는 한 문장보다 한 표현으로 시작해도 자연스럽습니다.",
  ES: "스페인어는 짧은 감정 표현부터 시작하면 훨씬 편해요.",
  DE: "독일어는 짧고 분명하게 시작해도 대화가 잘 이어집니다.",
  PT: "포르투갈어는 가벼운 일상 질문부터 시작해보세요.",
  IT: "이탈리아어는 오늘 기분 같은 가벼운 주제가 잘 맞아요.",
};

export function getConversationPrompts(language: RoomLanguage): PromptItem[] {
  return COMMON_PROMPTS.map((item) => ({
    ...item,
    prompt: `${item.prompt} ${LANGUAGE_HINTS[language] ?? ""}`.trim(),
  }));
}

export function getRandomPrompt(language: RoomLanguage, previousId?: string): PromptItem {
  const list = getConversationPrompts(language);
  const candidates = list.filter((item) => item.id !== previousId);
  const target = candidates.length ? candidates : list;
  return target[Math.floor(Math.random() * target.length)];
}
