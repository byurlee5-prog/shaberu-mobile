import { router } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  Modal,
} from "react-native";
import { AppHeader } from "../src/components/AppHeader";
import { BottomNav } from "../src/components/BottomNav";
import { RoomCard } from "../src/components/RoomCard";
import { rooms } from "../src/mock/data";
import { colors } from "../src/theme/colors";
import { useSession } from "../src/hooks/useSession";

type HomeLang =
  | "ALL"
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

const primaryFilters: { label: string; value: HomeLang }[] = [
  { label: "전체", value: "ALL" },
  { label: "JP", value: "JP" },
  { label: "EN", value: "EN" },
  { label: "KR", value: "KR" },
  { label: "CH", value: "CH" },
];

const moreFilters: { label: string; value: HomeLang }[] = [
  { label: "VN", value: "VN" },
  { label: "TH", value: "TH" },
  { label: "FR", value: "FR" },
  { label: "ES", value: "ES" },
  { label: "DE", value: "DE" },
  { label: "PT", value: "PT" },
  { label: "IT", value: "IT" },
];

const chipLabelMap: Record<HomeLang, string> = {
  ALL: "전체",
  JP: "JP",
  EN: "EN",
  KR: "KR",
  CH: "CH",
  VN: "VN",
  TH: "TH",
  FR: "FR",
  ES: "ES",
  DE: "DE",
  PT: "PT",
  IT: "IT",
};

export default function HomeScreen() {
  const [selectedLang, setSelectedLang] = useState<HomeLang>("ALL");
  const [moreOpen, setMoreOpen] = useState(false);

  const filtered = useMemo(() => {
    if (selectedLang === "ALL") return rooms;
    return rooms.filter((r) => r.lang === selectedLang);
  }, [selectedLang]);

  const { me, usage, loading, error, refresh } = useSession();

  const remainText =
    typeof usage?.remainingSeconds === "number"
      ? `${Math.max(0, Math.floor(usage.remainingSeconds / 60))}분 남음`
      : "확인 중";

  const roomCountText = `${filtered.length}개의 대화방`;
  const selectedExtraChip = moreFilters.find((chip) => chip.value === selectedLang);

  return (
    <View style={styles.container}>
      <AppHeader
        title="Shaberu"
        subtitle="실시간 언어 라운지"
        right={
          <Pressable style={styles.headerBtn} onPress={() => router.push("/create-room")}>
            <Text style={styles.headerBtnText}>방 만들기</Text>
          </Pressable>
        }
      />

      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={styles.heroEyebrow}>WELCOME</Text>
          <Text style={styles.heroTitle}>{me?.nickname ?? "게스트"}님, 반가워요</Text>
          <Text style={styles.heroSubtitle}>지금 바로 대화방에 들어가거나 새로운 방을 열어보세요.</Text>

          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>이용 상태</Text>
              {loading ? (
                <View style={styles.inlineLoading}>
                  <ActivityIndicator color="#ffffff" size="small" />
                  <Text style={styles.summaryValue}>불러오는 중</Text>
                </View>
              ) : (
                <Text style={styles.summaryValue}>{remainText}</Text>
              )}
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>플랜</Text>
              <Text style={styles.summaryValue}>{usage?.isPremium ? "Premium" : "Free"}</Text>
            </View>
          </View>

          {!!error && (
            <Pressable onPress={refresh} style={styles.retryBox}>
              <Text style={styles.retryTitle}>일부 정보를 불러오지 못했어요</Text>
              <Text style={styles.retryAction}>다시 시도</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>관심 언어로 둘러보기</Text>
          <Text style={styles.sectionSub}>{roomCountText}</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {primaryFilters.map((chip) => {
            const active = selectedLang === chip.value;
            return (
              <Pressable
                key={chip.value}
                onPress={() => setSelectedLang(chip.value)}
                style={[styles.filterChip, active && styles.filterChipActive]}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>{chip.label}</Text>
              </Pressable>
            );
          })}

          <Pressable
            onPress={() => setMoreOpen(true)}
            style={[
              styles.filterChip,
              (selectedExtraChip || moreOpen) && styles.filterChipActive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                (selectedExtraChip || moreOpen) && styles.filterTextActive,
              ]}
            >
              {selectedExtraChip ? `${chipLabelMap[selectedLang]} …` : "…"}
            </Text>
          </Pressable>
        </ScrollView>

        <View style={styles.listHead}>
          <Text style={styles.listTitle}>지금 참여할 수 있는 대화방</Text>
          <Text style={styles.listSub}>편한 주제와 언어를 골라 바로 들어가 보세요.</Text>
        </View>

        <View style={styles.roomList}>
          {filtered.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onPress={() =>
                router.push({ pathname: "/voice-room", params: { roomId: String(room.id) } })
              }
            />
          ))}

          {filtered.length === 0 && (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>{chipLabelMap[selectedLang]} 라운지가 아직 준비 중이에요</Text>
              <Text style={styles.emptySub}>다른 언어를 먼저 둘러보거나 직접 방을 만들어보세요.</Text>
              <Pressable style={styles.emptyAction} onPress={() => router.push("/create-room")}>
                <Text style={styles.emptyActionText}>방 만들기</Text>
              </Pressable>
            </View>
          )}
        </View>
      </ScrollView>

      <Modal visible={moreOpen} transparent animationType="fade" onRequestClose={() => setMoreOpen(false)}>
        <Pressable style={styles.modalBackdrop} onPress={() => setMoreOpen(false)}>
          <Pressable style={styles.modalCard} onPress={() => {}}>
            <Text style={styles.modalTitle}>다른 언어</Text>
            <View style={styles.modalGrid}>
              {moreFilters.map((chip) => {
                const active = selectedLang === chip.value;
                return (
                  <Pressable
                    key={chip.value}
                    style={[styles.modalChip, active && styles.modalChipActive]}
                    onPress={() => {
                      setSelectedLang(chip.value);
                      setMoreOpen(false);
                    }}
                  >
                    <Text style={[styles.modalChipText, active && styles.modalChipTextActive]}>{chip.label}</Text>
                  </Pressable>
                );
              })}
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      <BottomNav
        current="home"
        onChange={(s) => {
          if (s === "notifications") router.push("/notifications");
          if (s === "create") router.push("/create-room");
          if (s === "profile") router.push("/profile");
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  headerBtn: {
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  headerBtnText: { color: colors.black, fontSize: 13, fontWeight: "700" },
  content: { flex: 1 },
  contentContainer: { padding: 16, paddingBottom: 24 },
  hero: {
    backgroundColor: "#171717",
    borderRadius: 28,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    marginBottom: 18,
  },
  heroEyebrow: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 8,
  },
  heroTitle: { color: colors.text, fontSize: 28, fontWeight: "700", marginBottom: 6 },
  heroSubtitle: { color: colors.subtext, fontSize: 13, lineHeight: 20, marginBottom: 16 },
  summaryRow: { flexDirection: "row", gap: 10 },
  summaryCard: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    borderRadius: 18,
    padding: 14,
  },
  summaryLabel: { color: colors.muted, fontSize: 12, marginBottom: 6 },
  summaryValue: { color: colors.text, fontSize: 16, fontWeight: "700" },
  inlineLoading: { flexDirection: "row", alignItems: "center", gap: 8 },
  retryBox: {
    marginTop: 12,
    backgroundColor: "#111111",
    borderWidth: 1,
    borderColor: "#2f2f35",
    borderRadius: 16,
    padding: 12,
  },
  retryTitle: { color: "#f4f4f5", fontSize: 13, marginBottom: 6 },
  retryAction: { color: "#93c5fd", fontSize: 12, fontWeight: "700" },
  sectionHeader: { marginBottom: 10 },
  sectionTitle: { color: colors.text, fontSize: 18, fontWeight: "700" },
  sectionSub: { color: colors.muted, fontSize: 12, marginTop: 3 },
  filterRow: { gap: 8, paddingBottom: 10 },
  filterChip: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#171717",
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  filterChipActive: { backgroundColor: colors.white, borderColor: colors.white },
  filterText: { color: "#d1d5db", fontSize: 14, fontWeight: "600" },
  filterTextActive: { color: colors.black },
  listHead: { marginBottom: 12, marginTop: 6 },
  listTitle: { color: colors.text, fontSize: 18, fontWeight: "700" },
  listSub: { color: colors.muted, fontSize: 12, marginTop: 3 },
  roomList: { gap: 12 },
  emptyCard: {
    backgroundColor: "#171717",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    padding: 18,
    alignItems: "flex-start",
  },
  emptyTitle: { color: colors.text, fontSize: 16, fontWeight: "700", marginBottom: 6 },
  emptySub: { color: colors.subtext, fontSize: 13, lineHeight: 20, marginBottom: 14 },
  emptyAction: {
    backgroundColor: colors.white,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  emptyActionText: { color: colors.black, fontSize: 13, fontWeight: "700" },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    padding: 20,
  },
  modalCard: {
    backgroundColor: "#171717",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
  },
  modalTitle: { color: colors.text, fontSize: 17, fontWeight: "700", marginBottom: 14 },
  modalGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  modalChip: {
    minWidth: 64,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.bg,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  modalChipActive: { backgroundColor: colors.white, borderColor: colors.white },
  modalChipText: { color: colors.text, fontSize: 14, fontWeight: "700" },
  modalChipTextActive: { color: colors.black },
});
