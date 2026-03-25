import React from "react";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

const interestTags = ["일본어", "영어", "중국어", "일상 대화", "초급", "듣기 중심"];
const recentRooms = [
  { id: "1", title: "일본어 초급 수다방", lang: "JP", time: "오늘" },
  { id: "2", title: "English Free Talk", lang: "EN", time: "어제" },
  { id: "3", title: "중국어 표현 연습", lang: "CH", time: "2일 전" },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.heroCard}>
          <View style={styles.avatarWrap}>
            <Text style={styles.avatar}>🙂</Text>
          </View>

          <View style={styles.heroTextWrap}>
            <Text style={styles.name}>형민</Text>
            <Text style={styles.subText}>실시간 언어 대화 라운지</Text>
          </View>

          <Pressable style={styles.editButton}>
            <Text style={styles.editButtonText}>프로필 수정</Text>
          </Pressable>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>참여한 방</Text>
            <Text style={styles.statValue}>28</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>즐겨찾기</Text>
            <Text style={styles.statValue}>12</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>최근 활동</Text>
            <Text style={styles.statValue}>오늘</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>관심 언어</Text>
          <View style={styles.tagWrap}>
            {interestTags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>최근 참여한 방</Text>
          <View style={styles.listCard}>
            {recentRooms.map((room, index) => (
              <View key={room.id} style={[styles.roomRow, index === recentRooms.length - 1 && styles.roomRowLast]}>
                <View style={styles.roomLeft}>
                  <View style={styles.langBadge}>
                    <Text style={styles.langBadgeText}>{room.lang}</Text>
                  </View>
                  <View style={styles.roomMeta}>
                    <Text style={styles.roomTitle}>{room.title}</Text>
                    <Text style={styles.roomTime}>{room.time}</Text>
                  </View>
                </View>
                <Pressable style={styles.reenterButton}>
                  <Text style={styles.reenterButtonText}>다시 보기</Text>
                </Pressable>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>설정</Text>
          <View style={styles.listCard}>
            {["알림 설정", "언어 설정", "도움말", "로그아웃"].map((item, index, arr) => (
              <Pressable key={item} style={[styles.settingRow, index === arr.length - 1 && styles.roomRowLast]}>
                <Text style={styles.settingText}>{item}</Text>
                <Text style={styles.settingArrow}>›</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#05070B",
  },
  container: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 28,
    gap: 16,
  },
  heroCard: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#202534",
    backgroundColor: "#0D1016",
    padding: 18,
    gap: 14,
  },
  avatarWrap: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#151A24",
    alignItems: "center",
    justifyContent: "center",
  },
  avatar: {
    fontSize: 34,
  },
  heroTextWrap: {
    gap: 4,
  },
  name: {
    color: "#F5F7FA",
    fontSize: 28,
    fontWeight: "800",
  },
  subText: {
    color: "#96A0B5",
    fontSize: 14,
  },
  editButton: {
    alignSelf: "flex-start",
    borderRadius: 999,
    backgroundColor: "#EEF2F7",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  editButtonText: {
    color: "#111827",
    fontSize: 13,
    fontWeight: "800",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#202534",
    backgroundColor: "#0D1016",
    paddingVertical: 14,
    paddingHorizontal: 12,
    gap: 6,
  },
  statLabel: {
    color: "#96A0B5",
    fontSize: 12,
    fontWeight: "700",
  },
  statValue: {
    color: "#F5F7FA",
    fontSize: 22,
    fontWeight: "800",
  },
  section: {
    gap: 10,
  },
  sectionTitle: {
    color: "#F5F7FA",
    fontSize: 18,
    fontWeight: "800",
  },
  tagWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tag: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#2A3140",
    backgroundColor: "#111722",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  tagText: {
    color: "#DFE7F2",
    fontSize: 12,
    fontWeight: "700",
  },
  listCard: {
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#202534",
    backgroundColor: "#0D1016",
    overflow: "hidden",
  },
  roomRow: {
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#181D28",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  roomRowLast: {
    borderBottomWidth: 0,
  },
  roomLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 10,
  },
  langBadge: {
    minWidth: 42,
    height: 30,
    borderRadius: 999,
    backgroundColor: "#151B27",
    borderWidth: 1,
    borderColor: "#2A3140",
    alignItems: "center",
    justifyContent: "center",
  },
  langBadgeText: {
    color: "#F5F7FA",
    fontSize: 12,
    fontWeight: "800",
  },
  roomMeta: {
    flex: 1,
    gap: 4,
  },
  roomTitle: {
    color: "#F5F7FA",
    fontSize: 14,
    fontWeight: "700",
  },
  roomTime: {
    color: "#8B95A7",
    fontSize: 12,
  },
  reenterButton: {
    borderRadius: 999,
    backgroundColor: "#151B27",
    borderWidth: 1,
    borderColor: "#2A3140",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  reenterButtonText: {
    color: "#E7EDF8",
    fontSize: 12,
    fontWeight: "800",
  },
  settingRow: {
    paddingHorizontal: 14,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#181D28",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  settingText: {
    color: "#F5F7FA",
    fontSize: 15,
    fontWeight: "700",
  },
  settingArrow: {
    color: "#7D8796",
    fontSize: 22,
    fontWeight: "700",
  },
});
