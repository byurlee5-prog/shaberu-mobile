import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type PersonRole = "host" | "speaker" | "listener";

type Person = {
  id: string;
  name: string;
  avatar: string;
  flag: string;
  bio?: string;
  role?: PersonRole;
};

type Msg = {
  id: string;
  sender: string;
  text: string;
  mine: boolean;
};

// 💡 '참여하기' 기능 테스트를 위해 You(본인)를 초기 스피커에서 빼고 리스너로 내렸습니다.
const INITIAL_SPEAKERS: Person[] = [
  { id: "mika", name: "Mika", avatar: "🌸", flag: "🇯🇵", bio: "일본어 초급 수다방을 열었어요.", role: "host" },
  { id: "ken", name: "Ken", avatar: "🧑", flag: "🇯🇵", bio: "일상 대화를 좋아해요.", role: "speaker" },
  { id: "sora", name: "Sora", avatar: "🐣", flag: "🇯🇵", bio: "천천히 말해도 좋아요.", role: "speaker" },
  { id: "amy", name: "Amy", avatar: "😄", flag: "🇺🇸", bio: "영어와 일본어를 함께 써요.", role: "speaker" },
  { id: "jun", name: "Jun", avatar: "🎧", flag: "🇯🇵", bio: "듣기 중심으로 참여 중이에요.", role: "speaker" },
  { id: "li", name: "Li", avatar: "🐼", flag: "🇨🇳", bio: "짧은 표현 연습을 좋아해요.", role: "speaker" },
  { id: "min", name: "Min", avatar: "⭐", flag: "🇰🇷", bio: "처음 보는 사람과 이야기하는 걸 좋아해요.", role: "speaker" },
];

const INITIAL_LISTENERS: Person[] = [
  { id: "you", name: "You", avatar: "🙂", flag: "🇰🇷", bio: "편하게 듣고 말하는 중이에요.", role: "listener" }, // 본인
  { id: "alex", name: "Alex", avatar: "🟢", flag: "🇺🇸", bio: "가볍게 듣고 있어요.", role: "listener" },
  { id: "lena", name: "Lena", avatar: "🟣", flag: "🇫🇷", bio: "표현 추천을 자주 봐요.", role: "listener" },
  { id: "noah", name: "Noah", avatar: "🟠", flag: "🇺🇸", bio: "잠깐 들렀다가 가는 중이에요.", role: "listener" },
  { id: "nari", name: "Nari", avatar: "🔵", flag: "🇰🇷", bio: "일본어 회화에 관심 있어요.", role: "listener" },
];

const INITIAL_MESSAGES: Msg[] = [
  { id: "1", sender: "Mika", text: "こんにちは、ゆっくり話しても大丈夫です。", mine: false },
  { id: "2", sender: "You", text: "안녕하세요. 천천히 말해주시면 좋아요.", mine: true },
  { id: "3", sender: "Ken", text: "오늘은 일상 대화로 가볍게 이야기해요.", mine: false },
  { id: "4", sender: "Amy", text: "영어 한마디라도 먼저 말해봐도 좋아요.", mine: false },
];

const PROMPTS = [
  "오늘 가장 기억에 남는 순간 하나만 말해볼까요?",
  "요즘 빠진 취미가 있다면 짧게 소개해볼까요?",
  "오늘 먹은 것 중 가장 맛있었던 걸 말해볼까요?",
  "가보고 싶은 도시가 있다면 어디인지 이야기해볼까요?",
];

function mockSuggestion(text: string) {
  const value = text.trim();
  if (!value) return { translated: "추천 결과", pronunciation: "pronunciation" };
  const lowered = value.toLowerCase();
  const map: Record<string, { translated: string; pronunciation: string }> = {
    hello: { translated: "こんにちは", pronunciation: "kon-ni-chi-wa" },
    hi: { translated: "やあ", pronunciation: "ya-a" },
    안녕: { translated: "こんにちは", pronunciation: "kon-ni-chi-wa" },
    고마워: { translated: "ありがとう", pronunciation: "a-ri-ga-to-u" },
    thanks: { translated: "ありがとう", pronunciation: "a-ri-ga-to-u" },
  };
  if (map[lowered]) return map[lowered];
  if (map[value]) return map[value];
  return { translated: `JP · ${value}`, pronunciation: `${value} · mock` };
}

// 💡 SpeakerCard에 리액션과 마이크 음소거 딱지를 띄우기 위한 Props 추가
function SpeakerCard({ 
  person, 
  onPress, 
  reaction, 
  isMuted 
}: { 
  person: Person; 
  onPress: (person: Person) => void;
  reaction?: string;
  isMuted?: boolean;
}) {
  return (
    <Pressable style={styles.personCard} onPress={() => onPress(person)}>
      {person.role === "host" && <Text style={styles.hostBadge}>HOST</Text>}
      
      <View style={styles.personAvatarWrap}>
        <Text style={styles.personAvatar}>{person.avatar}</Text>
        
        {/* 2.5초간 뜨는 리액션 표시 */}
        {reaction && (
          <View style={styles.reactionFloat}>
            <Text style={{ fontSize: 20 }}>{reaction}</Text>
          </View>
        )}

        {/* 음소거 표시 (본인이 스피커이고 마이크가 꺼져있을 때) */}
        {isMuted && (
          <View style={styles.muteBadge}>
            <Text style={{ fontSize: 8 }}>🔇</Text>
          </View>
        )}
      </View>
      
      <View style={styles.personFooter}>
        <Text style={styles.personName} numberOfLines={1}>{person.name}</Text>
        <Text style={styles.personFlag}>{person.flag}</Text>
      </View>
    </Pressable>
  );
}

function ListenerChip({ 
  person, 
  onPress,
  reaction
}: { 
  person: Person; 
  onPress: (person: Person) => void;
  reaction?: string;
}) {
  return (
    <Pressable style={styles.listenerChip} onPress={() => onPress(person)}>
      <View>
        <Text style={styles.listenerAvatar}>{person.avatar}</Text>
        {/* 리스너 상태일 때 리액션 표시 */}
        {reaction && (
          <View style={styles.reactionFloatSmall}>
            <Text style={{ fontSize: 14 }}>{reaction}</Text>
          </View>
        )}
      </View>
      <Text style={styles.listenerName} numberOfLines={1}>{person.name}</Text>
    </Pressable>
  );
}

function MessageBubble({ item }: { item: Msg }) {
  return (
    <View style={[styles.chatBubble, item.mine ? styles.chatMine : styles.chatOther]}>
      <Text style={styles.chatSender}>{item.sender}</Text>
      <Text style={styles.chatText}>{item.text}</Text>
    </View>
  );
}

export default function VoiceRoomScreen() {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<Msg[]>(INITIAL_MESSAGES);
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [promptIndex, setPromptIndex] = useState(0);
  const [suggestInput, setSuggestInput] = useState("");
  const [isTypingMode, setIsTypingMode] = useState(false);

  // 💡 상태 관리용 State들
  const [speakers, setSpeakers] = useState<Person[]>(INITIAL_SPEAKERS);
  const [listeners, setListeners] = useState<Person[]>(INITIAL_LISTENERS);
  const [isMicOn, setIsMicOn] = useState(false); // 기본 마이크 끄기 상태
  
  const [showReactionPicker, setShowReactionPicker] = useState(false);
  const [activeReactions, setActiveReactions] = useState<Record<string, string>>({});

  const listRef = useRef<FlatList<Msg>>(null);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setPromptIndex((prev) => (prev + 1) % PROMPTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isTypingMode) {
      setTimeout(() => inputRef.current?.focus(), 100); 
    }
  }, [isTypingMode]);

  const currentPrompt = useMemo(() => PROMPTS[promptIndex], [promptIndex]);
  const suggest = useMemo(() => mockSuggestion(suggestInput), [suggestInput]);

  // 본인이 현재 스피커인지 리스너인지 파악
  const isYouSpeaker = useMemo(() => speakers.some(p => p.id === "you"), [speakers]);

  const scrollToBottom = (animated = true) => {
    requestAnimationFrame(() => {
      listRef.current?.scrollToEnd({ animated });
    });
  };

  const handleSend = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: `m-${Date.now()}`, sender: "You", text, mine: true }]);
    setDraft("");
    setTimeout(() => scrollToBottom(true), 100);
  };

  // 💡 리액션 2.5초 표시 로직
  const handleSelectReaction = (emoji: string) => {
    setShowReactionPicker(false);
    setActiveReactions(prev => ({ ...prev, "you": emoji }));
    
    setTimeout(() => {
      setActiveReactions(prev => {
        const newState = { ...prev };
        delete newState["you"];
        return newState;
      });
    }, 2500);
  };

  // 💡 호스트에게 참여 승인 묻는 로직
  const handleJoinRequest = () => {
    if (isYouSpeaker) {
      Alert.alert("알림", "이미 스피커로 참여 중입니다.");
      return;
    }

    Alert.alert("참여 요청", "호스트에게 스피커 참여를 요청하시겠습니까?", [
      { text: "취소", style: "cancel" },
      { 
        text: "요청하기", 
        onPress: () => {
          // 승인 대기 시뮬레이션
          setTimeout(() => {
            const isApproved = Math.random() > 0.3; // 70% 확률로 승인
            if (isApproved) {
              Alert.alert("승인됨", "호스트가 참여를 승인했습니다!");
              // 리스너에서 빼고 스피커에 추가
              setListeners(prev => prev.filter(p => p.id !== "you"));
              setSpeakers(prev => [...prev, { id: "you", name: "You", avatar: "🙂", flag: "🇰🇷", role: "speaker" }]);
            } else {
              Alert.alert("거절됨", "호스트가 지금은 자리가 없다고 합니다.");
            }
          }, 1500);
        }
      }
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#05070B" translucent={false} />
      
      <View style={styles.container}>
        {/* [1단] 상단 영역 */}
        <View style={styles.topFixedArea}>
          <View style={styles.topBar}>
            <Pressable style={styles.topBtn}><Text style={styles.topBtnText}>‹</Text></Pressable>
            <View style={styles.topTitleWrap}><Text style={styles.topTitle}>일상 대화 · JP</Text></View>
            <Pressable style={styles.topBtn}><Text style={styles.topBtnSmall}>홈</Text></Pressable>
          </View>

          <View style={styles.ticker}>
            <Text style={styles.tickerLabel}>흐름</Text>
            <Text style={styles.tickerText} numberOfLines={1}>{currentPrompt}</Text>
          </View>

          <View style={styles.peopleWrap}>
            <View style={styles.peopleGrid}>
              {/* 스피커 렌더링 */}
              {speakers.map((person) => (
                <SpeakerCard 
                  key={person.id} 
                  person={person} 
                  onPress={setSelectedPerson} 
                  reaction={activeReactions[person.id]}
                  isMuted={person.id === "you" && !isMicOn} // 본인이고 마이크 꺼져있을 때만 음소거 표시
                />
              ))}
            </View>
            <View style={styles.listenersWrap}>
              <Text style={styles.listenersTitle}>함께 듣고 있는 사람들</Text>
              <View style={styles.listenerRow}>
                {/* 리스너 렌더링 */}
                {listeners.map((person) => (
                  <ListenerChip 
                    key={person.id} 
                    person={person} 
                    onPress={setSelectedPerson} 
                    reaction={activeReactions[person.id]}
                  />
                ))}
              </View>
            </View>
          </View>

          <View style={styles.suggestWrap}>
            <Text style={styles.sectionTitle}>표현 추천</Text>
            <View style={styles.suggestRow}>
              <View style={styles.suggestBox}>
                <Text style={styles.suggestLabel}>입력</Text>
                <TextInput
                  value={suggestInput}
                  onChangeText={setSuggestInput}
                  placeholder="단어나 짧은 표현"
                  placeholderTextColor="#6F7888"
                  style={styles.suggestInput}
                  returnKeyType="done"
                  blurOnSubmit={false}
                />
              </View>
              <View style={styles.suggestBox}>
                <Text style={styles.suggestLabel}>번역 · 발음</Text>
                <Text style={styles.suggestResult}>{suggest.translated}</Text>
                <Text style={styles.suggestPron}>{suggest.pronunciation}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* [2단] 채팅 영역 */}
        <View style={[styles.chatWrap, { flex: 1, marginTop: 8, marginBottom: 8 }]}>
          <Text style={styles.sectionTitle}>채팅</Text>
          <FlatList
            ref={listRef}
            style={{ flex: 1 }}
            data={messages}
            renderItem={({ item }) => <MessageBubble item={item} />}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.chatContent}
            keyboardShouldPersistTaps="handled"
            onContentSizeChange={() => scrollToBottom(true)}
            onLayout={() => scrollToBottom(false)}
          />
        </View>

        {/* [3단] 하단 영역 */}
        <View style={styles.bottomArea}>
          <View style={styles.statusRow}>
            {/* 현재 상태 동적 변경 */}
            <Text style={styles.statusText}>현재 상태: {isYouSpeaker ? "Speaker" : "Listener"}</Text>
            <Text style={styles.statusText}>무료 1시간 30분</Text>
          </View>

          {/* 리액션 선택 오버레이 팝업 */}
          {showReactionPicker && (
            <View style={styles.reactionPickerPanel}>
              {["👍", "❤️", "😂", "😲", "👏"].map(emoji => (
                <Pressable key={emoji} onPress={() => handleSelectReaction(emoji)} style={styles.reactionEmojiBtn}>
                  <Text style={{ fontSize: 24 }}>{emoji}</Text>
                </Pressable>
              ))}
            </View>
          )}

          <View style={styles.composerRow}>
            <Pressable style={styles.inputWrap} onPress={() => setIsTypingMode(true)}>
              <Text style={{ color: draft ? "#F5F7FA" : "#666D7D", fontSize: 14 }}>
                {draft || "메시지 입력..."}
              </Text>
            </Pressable>
            <Pressable style={styles.sendBtn} onPress={() => { if(draft) handleSend(); else setIsTypingMode(true); }}>
              <Text style={styles.sendText}>전송</Text>
            </Pressable>
          </View>

          <View style={styles.actionRow}>
            <Pressable 
              style={({ pressed }) => [styles.actionBtn, { opacity: pressed ? 0.5 : 1 }]} 
              onPress={() => setShowReactionPicker(!showReactionPicker)}
            >
              <Text style={styles.actionText}>리액션</Text>
            </Pressable>

            {/* 💡 신청 -> 참여하기 텍스트 변경 및 로직 연동 */}
            <Pressable 
              style={({ pressed }) => [styles.actionBtn, styles.actionBtnActive, { opacity: pressed ? 0.5 : 1 }]} 
              onPress={handleJoinRequest}
            >
              <Text style={styles.actionText}>참여하기</Text>
            </Pressable>

            {/* 💡 마이크 스위치 로직 연동 */}
            <Pressable 
              style={({ pressed }) => [
                styles.actionBtn, 
                isMicOn && { backgroundColor: "#1B2332", borderColor: "#8FA3C9" },
                { opacity: pressed ? 0.5 : 1 }
              ]} 
              onPress={() => {
                if(!isYouSpeaker) {
                  Alert.alert("알림", "스피커로 참여 중일 때만 마이크를 켤 수 있습니다.");
                  return;
                }
                setIsMicOn(!isMicOn);
              }}
            >
              <Text style={[styles.actionText, isMicOn && { color: "#90BAFF" }]}>
                {isMicOn ? "마이크 ON" : "마이크 OFF"}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>

      {/* 타이핑 오버레이 모달 */}
      <Modal visible={isTypingMode} transparent animationType="fade">
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <Pressable style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' }} onPress={() => { Keyboard.dismiss(); setIsTypingMode(false); }} />
          <View style={styles.typingOverlayContainer}>
            <TextInput
              ref={inputRef} 
              value={draft}
              onChangeText={setDraft}
              placeholder="메시지 입력..."
              placeholderTextColor="#666D7D"
              style={styles.typingOverlayInput}
              returnKeyType="send"
              onSubmitEditing={handleSend}
            />
            <Pressable style={styles.typingOverlaySendBtn} onPress={handleSend}>
              <Text style={styles.sendText}>전송</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* 프로필 모달 */}
      <Modal visible={selectedPerson !== null} transparent animationType="fade" onRequestClose={() => setSelectedPerson(null)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setSelectedPerson(null)}>
          <View style={styles.modalCard}>
            <Text style={styles.modalAvatar}>{selectedPerson?.avatar}</Text>
            <View style={styles.modalTitleRow}>
              <Text style={styles.modalName}>{selectedPerson?.name}</Text>
              <Text style={styles.modalFlag}>{selectedPerson?.flag}</Text>
            </View>
            <Text style={styles.modalRole}>
              {selectedPerson?.role === "host" ? "Host" : selectedPerson?.role === "listener" ? "Listener" : "Speaker"}
            </Text>
            <Text style={styles.modalBio}>{selectedPerson?.bio}</Text>
            <Pressable style={styles.modalClose} onPress={() => setSelectedPerson(null)}>
              <Text style={styles.modalCloseText}>닫기</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#05070B" },
  container: { flex: 1, paddingHorizontal: 12, paddingTop: 12, paddingBottom: Platform.OS === "android" ? 32 : 12, backgroundColor: "#05070B" },
  topFixedArea: { gap: 8 },
  topBar: { flexDirection: "row", alignItems: "center", gap: 8, height: 40 },
  topBtn: { width: 42, height: 34, borderRadius: 12, borderWidth: 1, borderColor: "#232734", backgroundColor: "#0D1016", alignItems: "center", justifyContent: "center" },
  topBtnText: { color: "#F5F7FA", fontSize: 24, fontWeight: "700", marginTop: -2 },
  topBtnSmall: { color: "#F5F7FA", fontSize: 13, fontWeight: "800" },
  topTitleWrap: { flex: 1, height: 34, borderRadius: 999, borderWidth: 1, borderColor: "#232734", backgroundColor: "#0D1016", alignItems: "center", justifyContent: "center" },
  topTitle: { color: "#F5F7FA", fontSize: 12, fontWeight: "700" },
  ticker: { height: 32, borderRadius: 12, borderWidth: 1, borderColor: "#2A3140", backgroundColor: "#10141C", paddingHorizontal: 10, flexDirection: "row", alignItems: "center", gap: 8 },
  tickerLabel: { color: "#9FB8FF", fontSize: 11, fontWeight: "800" },
  tickerText: { flex: 1, color: "#DCE2EA", fontSize: 12, fontWeight: "600" },
  peopleWrap: { borderRadius: 18, borderWidth: 1, borderColor: "#232734", backgroundColor: "#0D1016", padding: 10, gap: 8 },
  peopleGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 6 },
  personCard: { width: "23.4%", aspectRatio: 0.9, borderRadius: 12, borderWidth: 1, borderColor: "#232734", backgroundColor: "#10131A", paddingTop: 10, paddingHorizontal: 7, paddingBottom: 6, position: "relative" },
  hostBadge: { position: "absolute", left: -6, top: -8, backgroundColor: "#F7D66B", color: "#10131A", fontSize: 8, fontWeight: "900", paddingHorizontal: 6, paddingVertical: 2, borderRadius: 999, transform: [{ rotate: "-12deg" }], zIndex: 3 },
  personAvatarWrap: { flex: 1, alignItems: "center", justifyContent: "center" },
  personAvatar: { fontSize: 22 },
  
  // 💡 리액션 플로팅 & 음소거 뱃지 스타일
  reactionFloat: { position: "absolute", top: -10, backgroundColor: "rgba(0,0,0,0.6)", padding: 4, borderRadius: 20 },
  reactionFloatSmall: { position: "absolute", top: -14, left: 4, backgroundColor: "rgba(0,0,0,0.6)", padding: 2, borderRadius: 10, zIndex: 5 },
  muteBadge: { position: "absolute", bottom: 0, right: 0, backgroundColor: "#EF4444", borderRadius: 8, padding: 2, borderWidth: 1, borderColor: "#10131A" },
  
  personFooter: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 4, gap: 4 },
  personName: { flex: 1, color: "#F5F7FA", fontSize: 10, fontWeight: "700" },
  personFlag: { fontSize: 12 },
  listenersWrap: { gap: 5 },
  listenersTitle: { color: "#9AA4B2", fontSize: 10, fontWeight: "700" },
  listenerRow: { flexDirection: "row", gap: 7, flexWrap: "wrap" },
  listenerChip: { minWidth: 64, maxWidth: 82, borderRadius: 999, borderWidth: 1, borderColor: "#232734", backgroundColor: "#111722", paddingHorizontal: 8, paddingVertical: 5, flexDirection: "row", alignItems: "center", gap: 5 },
  listenerAvatar: { fontSize: 11 },
  listenerName: { color: "#DCE2EA", fontSize: 10, flexShrink: 1 },
  suggestWrap: { borderRadius: 16, borderWidth: 1, borderColor: "#232734", backgroundColor: "#0D1016", padding: 10, gap: 8 },
  sectionTitle: { color: "#F5F7FA", fontSize: 13, fontWeight: "800" },
  suggestRow: { flexDirection: "row", gap: 8 },
  suggestBox: { flex: 1, borderRadius: 12, backgroundColor: "#121722", padding: 10, minHeight: 62, justifyContent: "center" },
  suggestLabel: { color: "#95A0B3", fontSize: 10, fontWeight: "700", marginBottom: 6 },
  suggestInput: { color: "#F5F7FA", fontSize: 14, paddingVertical: 0 },
  suggestResult: { color: "#F5F7FA", fontSize: 14, fontWeight: "800" },
  suggestPron: { color: "#90BAFF", fontSize: 11, marginTop: 4 },
  chatWrap: { borderRadius: 16, borderWidth: 1, borderColor: "#232734", backgroundColor: "#0D1016", padding: 10, minHeight: 120 },
  chatContent: { paddingTop: 2, paddingBottom: 6 },
  chatBubble: { maxWidth: "86%", borderRadius: 14, paddingHorizontal: 10, paddingVertical: 8, marginTop: 8 },
  chatMine: { alignSelf: "flex-end", backgroundColor: "#1B2332" },
  chatOther: { alignSelf: "flex-start", backgroundColor: "#141924" },
  chatSender: { color: "#8FA3C9", fontSize: 10, fontWeight: "700", marginBottom: 3 },
  chatText: { color: "#F5F7FA", fontSize: 13, lineHeight: 18 },
  bottomArea: { gap: 8, position: "relative" },
  statusRow: { flexDirection: "row", justifyContent: "space-between" },
  statusText: { color: "#9AA4B2", fontSize: 11, fontWeight: "700" },
  composerRow: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  inputWrap: { flex: 1, minHeight: 56, borderRadius: 14, borderWidth: 1, borderColor: "#232734", backgroundColor: "#0D1016", paddingHorizontal: 12, paddingVertical: 8, justifyContent: "center" },
  input: { color: "#F5F7FA", fontSize: 14 },
  sendBtn: { width: 74, height: 56, borderRadius: 14, backgroundColor: "#EEF2F7", alignItems: "center", justifyContent: "center" },
  sendText: { color: "#111827", fontWeight: "800", fontSize: 14 },
  
  // 💡 리액션 선택 팝업 패널
  reactionPickerPanel: { position: "absolute", bottom: 64, left: 0, backgroundColor: "#121722", borderRadius: 16, padding: 8, flexDirection: "row", gap: 12, borderWidth: 1, borderColor: "#2A3140", zIndex: 10 },
  reactionEmojiBtn: { padding: 4 },

  actionRow: { flexDirection: "row", gap: 8 },
  actionBtn: { flex: 1, height: 44, borderRadius: 12, borderWidth: 1, borderColor: "#2A3140", backgroundColor: "#121722", alignItems: "center", justifyContent: "center" },
  actionBtnActive: { backgroundColor: "#13202D", borderColor: "#244765" },
  actionText: { color: "#E5E7EB", fontSize: 13, fontWeight: "800" },
  modalBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.45)", alignItems: "center", justifyContent: "center", paddingHorizontal: 24 },
  modalCard: { width: "100%", borderRadius: 22, borderWidth: 1, borderColor: "#232734", backgroundColor: "#0D1016", padding: 20, alignItems: "center" },
  modalAvatar: { fontSize: 46, marginBottom: 10 },
  modalTitleRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 },
  modalName: { color: "#F5F7FA", fontSize: 22, fontWeight: "800" },
  modalFlag: { fontSize: 18 },
  modalRole: { color: "#9FB8FF", fontSize: 12, fontWeight: "800", marginBottom: 10 },
  modalBio: { color: "#D2D8E1", fontSize: 14, lineHeight: 20, textAlign: "center", marginBottom: 16 },
  modalClose: { backgroundColor: "#EEF2F7", borderRadius: 14, paddingHorizontal: 18, paddingVertical: 10 },
  modalCloseText: { color: "#111827", fontSize: 13, fontWeight: "800" },
  typingOverlayContainer: { backgroundColor: "#0D1016", paddingHorizontal: 12, paddingVertical: 10, flexDirection: "row", alignItems: "center", gap: 8, borderTopWidth: 1, borderColor: "#232734" },
  typingOverlayInput: { flex: 1, minHeight: 48, backgroundColor: "#1B2332", borderRadius: 12, paddingHorizontal: 14, color: "#F5F7FA", fontSize: 14 },
  typingOverlaySendBtn: { width: 64, height: 48, borderRadius: 12, backgroundColor: "#EEF2F7", alignItems: "center", justifyContent: "center" }
});