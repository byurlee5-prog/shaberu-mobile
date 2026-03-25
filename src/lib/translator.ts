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

export type TranslationResult = {
  translated: string;
  pronunciation: string;
};

const fallbackResult = (text: string): TranslationResult => ({
  translated: text.trim(),
  pronunciation: text.trim(),
});

const DICTIONARY: Record<string, Partial<Record<RoomLanguage, TranslationResult>>> = {
  "안녕": {
    JP: { translated: "こんにちは", pronunciation: "konnichiwa" },
    EN: { translated: "hello", pronunciation: "heh-low" },
    KR: { translated: "안녕", pronunciation: "annyeong" },
    CH: { translated: "你好", pronunciation: "nǐ hǎo" },
    VN: { translated: "xin chào", pronunciation: "sin chao" },
    TH: { translated: "สวัสดี", pronunciation: "sa-wat-dee" },
    FR: { translated: "bonjour", pronunciation: "bon-zhoor" },
    ES: { translated: "hola", pronunciation: "oh-la" },
    DE: { translated: "hallo", pronunciation: "ha-lo" },
    PT: { translated: "olá", pronunciation: "oh-lah" },
    IT: { translated: "ciao", pronunciation: "chao" },
  },
  "고마워": {
    JP: { translated: "ありがとう", pronunciation: "arigatou" },
    EN: { translated: "thank you", pronunciation: "thangk-yoo" },
    KR: { translated: "고마워", pronunciation: "gomawo" },
    CH: { translated: "谢谢", pronunciation: "xièxie" },
    VN: { translated: "cảm ơn", pronunciation: "gahm uhn" },
    TH: { translated: "ขอบคุณ", pronunciation: "khop khun" },
    FR: { translated: "merci", pronunciation: "mehr-see" },
    ES: { translated: "gracias", pronunciation: "grah-syahs" },
    DE: { translated: "danke", pronunciation: "dahn-kuh" },
    PT: { translated: "obrigado", pronunciation: "oh-bree-gah-doo" },
    IT: { translated: "grazie", pronunciation: "grat-tsyeh" },
  },
  "화장실": {
    JP: { translated: "トイレ", pronunciation: "toire" },
    EN: { translated: "bathroom", pronunciation: "bath-room" },
    KR: { translated: "화장실", pronunciation: "hwajangsil" },
    CH: { translated: "洗手间", pronunciation: "xǐshǒujiān" },
    VN: { translated: "nhà vệ sinh", pronunciation: "nya veh sin" },
    TH: { translated: "ห้องน้ำ", pronunciation: "hong-nam" },
    FR: { translated: "toilettes", pronunciation: "twa-let" },
    ES: { translated: "baño", pronunciation: "bahn-yo" },
    DE: { translated: "toilette", pronunciation: "toi-let-uh" },
    PT: { translated: "banheiro", pronunciation: "ban-yay-ro" },
    IT: { translated: "bagno", pronunciation: "bahn-yo" },
  },
  "물": {
    JP: { translated: "水", pronunciation: "mizu" },
    EN: { translated: "water", pronunciation: "wah-ter" },
    KR: { translated: "물", pronunciation: "mul" },
    CH: { translated: "水", pronunciation: "shuǐ" },
    VN: { translated: "nước", pronunciation: "nook" },
    TH: { translated: "น้ำ", pronunciation: "nam" },
    FR: { translated: "eau", pronunciation: "oh" },
    ES: { translated: "agua", pronunciation: "ah-gwa" },
    DE: { translated: "wasser", pronunciation: "vah-ser" },
    PT: { translated: "água", pronunciation: "ah-gwa" },
    IT: { translated: "acqua", pronunciation: "ah-kwah" },
  },
};

const normalize = (text: string) => text.trim().toLowerCase();

const pickMatch = (text: string) => {
  const raw = text.trim();
  if (!raw) return undefined;

  const direct = DICTIONARY[raw];
  if (direct) return direct;

  const norm = normalize(raw);
  const key = Object.keys(DICTIONARY).find((candidate) => normalize(candidate) === norm);
  if (key) return DICTIONARY[key];

  return undefined;
};

export function translateKeyword(
  text: string,
  targetLanguage: RoomLanguage
): TranslationResult {
  const match = pickMatch(text);

  if (!match) {
    return fallbackResult(text);
  }

  return match[targetLanguage] ?? fallbackResult(text);
}

export function getSuggestedKeywords(): string[] {
  return Object.keys(DICTIONARY);
}

export default {
  translateKeyword,
  getSuggestedKeywords,
};
