export type Lang = "ALL" | "JP" | "EN" | "KR";
export type Role = "HOST" | "SPEAKER" | "LISTENER";

export type Room = {
  id: number;
  title: string;
  lang: Exclude<Lang, "ALL">;
  subtitle: string;
  speakers: number;
  listeners: number;
  blocked: string;
  topic: string;
  host: string;
  description: string;
  tags: string[];
};

export type Participant = {
  id: string;
  name: string;
  role: Role;
  speaking: boolean;
  flag: string;
};

export type ChatMessage = {
  id: string;
  sender: string;
  body: string;
  mine?: boolean;
};

export type Suggestion = {
  key: string;
  kanji: string;
  reading: string;
};
