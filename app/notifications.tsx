import { router } from "expo-router";
import React from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { AppHeader } from "../src/components/AppHeader";
import { BottomNav } from "../src/components/BottomNav";
import { colors } from "../src/theme/colors";

const notices = [
  {
    id: "n1",
    title: "참여 요청이 승인됐어요",
    subtitle: "English Free Talk 방에 바로 입장할 수 있습니다.",
    status: "방 입장 가능",
  },
  {
    id: "n2",
    title: "새로운 언어 추천이 열렸어요",
    subtitle: "중국어 · 베트남어 · 프랑스어 방을 둘러보세요.",
    status: "새 추천",
  },
  {
    id: "n3",
    title: "관심 방이 다시 열렸어요",
    subtitle: "일상 대화 JP 방이 다시 활성화됐습니다.",
    status: "다시 열림",
  },
];

export default function NotificationsScreen() {
  return (
    <View style={styles.container}>
      <AppHeader title="알림" subtitle="Notifications" />
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>중요한 소식만 모아봤어요</Text>
          <Text style={styles.infoSub}>
            참여 상태와 서비스 소식처럼 필요한 알림만 보여줍니다.
          </Text>
        </View>

        <View style={styles.listWrap}>
          {notices.map((item) => (
            <View key={item.id} style={styles.card}>
              <View style={styles.cardLeft}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSub}>{item.subtitle}</Text>
                <Text style={styles.cardStatus}>{item.status}</Text>
              </View>

              <Pressable style={styles.viewBtn}>
                <Text style={styles.viewBtnText}>보기</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>

      <BottomNav
        current="notifications"
        onChange={(s) => {
          if (s === "home") router.push("/home");
          if (s === "create") router.push("/create-room");
          if (s === "profile") router.push("/profile");
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    gap: 14,
  },
  infoBox: {
    backgroundColor: "#10141C",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    padding: 16,
  },
  infoTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800",
    marginBottom: 6,
  },
  infoSub: {
    color: colors.subtext,
    fontSize: 13,
    lineHeight: 18,
  },
  listWrap: {
    gap: 12,
  },
  card: {
    backgroundColor: "#10141C",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    padding: 16,
    flexDirection: "row",
    gap: 12,
  },
  cardLeft: {
    flex: 1,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "800",
  },
  cardSub: {
    color: colors.subtext,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 6,
  },
  cardStatus: {
    color: "#9FB8FF",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 10,
  },
  viewBtn: {
    alignSelf: "flex-start",
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  viewBtnText: {
    color: colors.black,
    fontSize: 12,
    fontWeight: "800",
  },
});
