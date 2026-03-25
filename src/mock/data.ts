import type { ChatMessage, Participant, Room, Suggestion } from "../types/common";

export const roomFlagMap: Record<Room["lang"], string> = {
  JP: "🇯🇵",
  EN: "🇺🇸",
  KR: "🇰🇷",
};

export const rooms: Room[] = [
  { id: 1, title: "일본어 초급 수다방", lang: "JP", subtitle: "느리게 말해도 괜찮아요", speakers: 5, listeners: 14, blocked: "KR 차단", topic: "일상 회화", host: "Mika", description: "", tags: ["초급"] },
  { id: 2, title: "English Free Talk", lang: "EN", subtitle: "Casual conversation for intermediates", speakers: 8, listeners: 21, blocked: "일부 국가 제한", topic: "Free topic", host: "Daniel", description: "", tags: ["중급"] },
  { id: 3, title: "한국어 교류 라운지", lang: "KR", subtitle: "한국어 배우는 외국인용", speakers: 3, listeners: 9, blocked: "공개", topic: "취미", host: "Sora", description: "", tags: ["한국어"] },
  { id: 4, title: "JLPT N4 말하기 연습", lang: "JP", subtitle: "짧은 문장으로 계속 말하기", speakers: 6, listeners: 11, blocked: "KR 차단", topic: "학습", host: "Yui", description: "", tags: ["N4"] },
];

export const participants: Participant[] = [
  { id: "mika", name: "Mika", role: "HOST", speaking: true, flag: "🇯🇵" },
  { id: "alex", name: "Alex", role: "SPEAKER", speaking: false, flag: "🇺🇸" },
  { id: "ren", name: "Ren", role: "SPEAKER", speaking: false, flag: "🇯🇵" },
  { id: "yui", name: "Yui", role: "SPEAKER", speaking: false, flag: "🇯🇵" },
  { id: "you", name: "You", role: "LISTENER", speaking: false, flag: "🇰🇷" },
  { id: "emma", name: "Emma", role: "LISTENER", speaking: false, flag: "🇬🇧" },
  { id: "kai", name: "Kai", role: "LISTENER", speaking: false, flag: "🇯🇵" },
  { id: "noah", name: "Noah", role: "LISTENER", speaking: false, flag: "🇺🇸" },
];

export const initialChat: ChatMessage[] = [
  { id: "1", sender: "Mika", body: "今日は仕事のあと何をしますか？" },
  { id: "2", sender: "Yui", body: "천천히 말해도 괜찮아요. 핵심 단어만 먼저 던져도 돼요." },
];

export const dictionary: Record<string, Suggestion> = {
  자신감: { key: "자신감", kanji: "自信", reading: "じしん" },
  친구: { key: "친구", kanji: "友達", reading: "ともだち" },
  여행: { key: "여행", kanji: "旅行", reading: "りょこう" },
  공부: { key: "공부", kanji: "勉強", reading: "べんきょう" },
  일본어: { key: "일본어", kanji: "日本語", reading: "にほんご" },
};

export const invites = [
  { id: 1, title: "일본어 초급 수다방", subtitle: "Mika invited you", status: "초대됨 3분 전" },
  { id: 2, title: "Travel English Lounge", subtitle: "Alex followed you back", status: "지금" },
  { id: 3, title: "Anime Talk JP", subtitle: "Speaker 신청이 승인됨", status: "14분 전" },
];
