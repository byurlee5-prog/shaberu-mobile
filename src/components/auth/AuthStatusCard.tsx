import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../auth/useAuth";

export function AuthStatusCard() {
  const { session, isGuest, signInAsGuest, signInWithGoogle, signOut } = useAuth();

  const remaining = Math.max(0, session.usage.dailyFreeMinutes - session.usage.usedMinutesToday);

  return (
    <View style={styles.card}>
      <Text style={styles.title}>{session.profile.displayName}</Text>
      <Text style={styles.sub}>
        상태: {isGuest ? "게스트" : "로그인"} · 남은 시간: {remaining}분
      </Text>
      <Text style={styles.meta}>
        모국어 {session.profile.nativeLanguage} / 관심 언어 {session.profile.learningLanguages.join(", ")}
      </Text>

      <View style={styles.row}>
        <Pressable style={styles.button} onPress={signInAsGuest}>
          <Text style={styles.buttonText}>게스트</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={signInWithGoogle}>
          <Text style={styles.buttonText}>Google</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={signOut}>
          <Text style={styles.buttonText}>로그아웃</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#232734",
    backgroundColor: "#0D1016",
    padding: 14,
  },
  title: {
    color: "#F5F7FA",
    fontSize: 16,
    fontWeight: "800",
  },
  sub: {
    color: "#D2D8E1",
    fontSize: 13,
  },
  meta: {
    color: "#9AA4B2",
    fontSize: 12,
  },
  row: {
    flexDirection: "row",
    gap: 8,
  },
  button: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2A3140",
    backgroundColor: "#121722",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#E5E7EB",
    fontSize: 13,
    fontWeight: "800",
  },
});
