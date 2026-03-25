import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView, Modal } from "react-native";
import { AppHeader } from "../src/components/AppHeader";
import { colors } from "../src/theme/colors";

const PRIMARY_LANGUAGE_OPTIONS = ["JP", "EN", "KR", "CH"] as const;
const EXTRA_LANGUAGE_OPTIONS = ["VN", "TH", "FR", "ES", "DE", "PT", "IT"] as const;
type RoomLang = (typeof PRIMARY_LANGUAGE_OPTIONS)[number] | (typeof EXTRA_LANGUAGE_OPTIONS)[number];
const TOPIC_OPTIONS = ["일상 대화", "자기소개", "여행", "취미", "스터디"] as const;

export default function CreateRoomScreen() {
  const [title, setTitle] = useState("나만의 일본어 수다방");
  const [lang, setLang] = useState<RoomLang>("JP");
  const [topic, setTopic] = useState("일상 대화");
  const [moreOpen, setMoreOpen] = useState(false);

  const titleHint = useMemo(() => {
    if (title.trim().length === 0) return "사람들이 들어왔을 때 바로 이해되는 제목이 좋아요.";
    if (title.trim().length < 6) return "제목을 조금만 더 구체적으로 적어보세요.";
    return "지금 제목이면 방의 분위기가 잘 전달됩니다.";
  }, [title]);

  return (
    <View style={styles.container}>
      <AppHeader title="방 만들기" subtitle="Create Room" />

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.heroCard}>
          <Text style={styles.heroTitle}>새로운 대화를 시작해보세요</Text>
          <Text style={styles.heroDescription}>
            주 언어와 주제를 정하면, 같은 관심사를 가진 사람들이 더 쉽게 들어올 수 있어요.
          </Text>
        </View>

        <Section label="방 제목" helper={titleHint}>
          <TextInput
            value={title}
            onChangeText={setTitle}
            style={styles.input}
            placeholder="예: 일본어 프리토킹 라운지"
            placeholderTextColor="#6b7280"
            maxLength={40}
          />
        </Section>

        <Section label="주 언어" helper="방의 중심이 되는 언어를 선택하세요.">
          <View style={styles.chipsWrap}>
            {PRIMARY_LANGUAGE_OPTIONS.map((item) => (
              <Pressable
                key={item}
                onPress={() => setLang(item)}
                style={[styles.chip, lang === item && styles.chipActive]}
              >
                <Text style={[styles.chipText, lang === item && styles.chipTextActive]}>{item}</Text>
              </Pressable>
            ))}
            <Pressable
              onPress={() => setMoreOpen(true)}
              style={[styles.chip, EXTRA_LANGUAGE_OPTIONS.includes(lang as any) && styles.chipActive]}
            >
              <Text style={[styles.chipText, EXTRA_LANGUAGE_OPTIONS.includes(lang as any) && styles.chipTextActive]}>
                {EXTRA_LANGUAGE_OPTIONS.includes(lang as any) ? `${lang} …` : "…"}
              </Text>
            </Pressable>
          </View>
        </Section>

        <Section label="주제" helper="가볍게 시작할 수 있는 주제가 참여를 더 쉽게 만듭니다.">
          <TextInput
            value={topic}
            onChangeText={setTopic}
            style={styles.input}
            placeholder="예: 여행, 취미, 자기소개"
            placeholderTextColor="#6b7280"
            maxLength={30}
          />
          <View style={styles.quickTopics}>
            {TOPIC_OPTIONS.map((item) => (
              <Pressable
                key={item}
                onPress={() => setTopic(item)}
                style={[styles.quickTopicChip, topic === item && styles.quickTopicChipActive]}
              >
                <Text style={[styles.quickTopicText, topic === item && styles.quickTopicTextActive]}>
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        </Section>

        <View style={styles.previewCard}>
          <Text style={styles.previewLabel}>미리보기</Text>
          <Text style={styles.previewTitle}>{title.trim() || "새로운 대화방"}</Text>
          <View style={styles.previewMetaRow}>
            <View style={styles.previewBadge}>
              <Text style={styles.previewBadgeText}>{lang}</Text>
            </View>
            <Text style={styles.previewMetaText}>{topic.trim() || "자유 대화"}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable style={styles.primary} onPress={() => router.push("/voice-room")}>
          <Text style={styles.primaryText}>방 생성하기</Text>
        </Pressable>
      </View>

      <Modal visible={moreOpen} transparent animationType="fade" onRequestClose={() => setMoreOpen(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setMoreOpen(false)}>
          <Pressable style={styles.modalCard} onPress={() => {}}>
            <Text style={styles.modalTitle}>다른 언어</Text>
            <View style={styles.modalGrid}>
              {EXTRA_LANGUAGE_OPTIONS.map((item) => {
                const active = lang === item;
                return (
                  <Pressable
                    key={item}
                    onPress={() => {
                      setLang(item);
                      setMoreOpen(false);
                    }}
                    style={[styles.modalChip, active && styles.modalChipActive]}
                  >
                    <Text style={[styles.modalChipText, active && styles.modalChipTextActive]}>{item}</Text>
                  </Pressable>
                );
              })}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

function Section({
  label,
  helper,
  children,
}: {
  label: string;
  helper?: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>{label}</Text>
      {helper ? <Text style={styles.sectionHelper}>{helper}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { flex: 1 },
  contentContainer: { padding: 16, gap: 16, paddingBottom: 24 },
  heroCard: {
    backgroundColor: "#171717",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    padding: 18,
    gap: 8,
  },
  heroTitle: { color: colors.text, fontSize: 20, fontWeight: "800" },
  heroDescription: { color: "#9ca3af", fontSize: 14, lineHeight: 20 },
  section: {
    backgroundColor: "#171717",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    padding: 16,
    gap: 12,
  },
  sectionLabel: { color: colors.text, fontSize: 14, fontWeight: "700" },
  sectionHelper: { color: "#9ca3af", fontSize: 13, lineHeight: 18 },
  input: {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    color: colors.text,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 14,
  },
  chipsWrap: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  chipActive: { backgroundColor: colors.white, borderColor: colors.white },
  chipText: { color: "#d1d5db", fontSize: 14, fontWeight: "600" },
  chipTextActive: { color: colors.black },
  quickTopics: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  quickTopicChip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: colors.bg,
  },
  quickTopicChipActive: { borderColor: "#4b5563", backgroundColor: "#1f2937" },
  quickTopicText: { color: "#d1d5db", fontSize: 13, fontWeight: "600" },
  quickTopicTextActive: { color: colors.text },
  previewCard: {
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#1f2937",
    borderRadius: 24,
    padding: 16,
    gap: 10,
  },
  previewLabel: { color: "#93c5fd", fontSize: 12, fontWeight: "700" },
  previewTitle: { color: colors.text, fontSize: 18, fontWeight: "800" },
  previewMetaRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  previewBadge: {
    backgroundColor: colors.white,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  previewBadgeText: { color: colors.black, fontSize: 12, fontWeight: "800" },
  previewMetaText: { color: "#d1d5db", fontSize: 13, fontWeight: "600" },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.bg,
    padding: 16,
  },
  primary: {
    backgroundColor: colors.white,
    borderRadius: 24,
    paddingVertical: 16,
    alignItems: "center",
  },
  primaryText: { color: colors.black, fontSize: 14, fontWeight: "700" },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    padding: 24,
  },
  modalCard: {
    backgroundColor: "#111111",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    padding: 18,
    gap: 14,
  },
  modalTitle: { color: colors.text, fontSize: 16, fontWeight: "700" },
  modalGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  modalChip: {
    minWidth: 64,
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  modalChipActive: { backgroundColor: colors.white, borderColor: colors.white },
  modalChipText: { color: colors.text, fontSize: 14, fontWeight: "700" },
  modalChipTextActive: { color: colors.black },
});
