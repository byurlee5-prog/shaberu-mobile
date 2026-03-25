import { router } from "expo-router";
import React from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { colors } from "../src/theme/colors";

const points = [
  { title: "실시간 회화방", desc: "언어별 방에 바로 들어가 듣고 말하며 연습할 수 있어요." },
  { title: "가볍게 시작", desc: "지금은 복잡한 가입 절차 없이 바로 둘러보고 흐름을 확인할 수 있어요." },
  { title: "빠른 입장", desc: "마음에 드는 방을 찾으면 바로 입장해서 대화 흐름을 따라갈 수 있어요." },
];

export default function OnboardingScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View>
        <Text style={styles.logo}>SHABERU</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>실시간 언어 회화 라운지</Text>
        </View>

        <Text style={styles.title}>듣기보다{"\n"}말하는 시간이{"\n"}늘어나게</Text>
        <Text style={styles.desc}>
          Shaberu는 언어별 회화방에 들어가 바로 듣고 말하며 연습하는 모바일 라운지입니다.
          가볍게 둘러보고, 마음에 드는 방으로 바로 들어가 보세요.
        </Text>
      </View>

      <View style={styles.pointsWrap}>
        {points.map((point, index) => (
          <View key={point.title} style={styles.pointCard}>
            <View style={styles.pointIndex}>
              <Text style={styles.pointIndexText}>0{index + 1}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.pointTitle}>{point.title}</Text>
              <Text style={styles.pointDesc}>{point.desc}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.actionGroup}>
        <Pressable style={styles.primary} onPress={() => router.replace("/home")}>
          <Text style={styles.primaryText}>Shaberu 시작하기</Text>
        </Pressable>

        <Pressable style={styles.disabledButton} disabled>
          <Text style={styles.disabledTitle}>Google로 시작하기</Text>
          <Text style={styles.disabledDesc}>준비 중</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 24, paddingTop: 40, paddingBottom: 36, gap: 20 },
  logo: { color: colors.muted, fontSize: 13, fontWeight: "800", letterSpacing: 3, marginBottom: 18 },
  badge: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#171717",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginBottom: 18,
  },
  badgeText: { color: "#d1d5db", fontSize: 12, fontWeight: "600" },
  title: { color: colors.text, fontSize: 42, fontWeight: "800", lineHeight: 48, marginBottom: 14 },
  desc: { color: colors.subtext, fontSize: 15, lineHeight: 24 },
  pointsWrap: { gap: 10 },
  pointCard: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "#141414",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 22,
    padding: 14,
  },
  pointIndex: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  pointIndexText: { color: colors.black, fontSize: 12, fontWeight: "800" },
  pointTitle: { color: colors.text, fontSize: 15, fontWeight: "700", marginBottom: 4 },
  pointDesc: { color: colors.subtext, fontSize: 13, lineHeight: 20 },
  actionGroup: { gap: 10, marginTop: 6 },
  primary: { backgroundColor: colors.white, borderRadius: 24, paddingVertical: 16, alignItems: "center" },
  primaryText: { color: colors.black, fontSize: 15, fontWeight: "800" },
  disabledButton: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: "#171717",
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: "center",
    opacity: 0.68,
  },
  disabledTitle: { color: colors.text, fontSize: 14, fontWeight: "700", marginBottom: 2 },
  disabledDesc: { color: colors.muted, fontSize: 12, fontWeight: "600" },
});
