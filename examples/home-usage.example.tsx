import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { AuthStatusCard } from "../src/components/auth/AuthStatusCard";
import { useAuth } from "../src/auth/useAuth";

export default function HomeExample() {
  const { session } = useAuth();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <AuthStatusCard />
        <View style={styles.card}>
          <Text style={styles.title}>홈에서 바로 쓰는 값</Text>
          <Text style={styles.text}>닉네임: {session.profile.displayName}</Text>
          <Text style={styles.text}>관심 언어: {session.profile.learningLanguages.join(", ")}</Text>
          <Text style={styles.text}>플랜: {session.usage.plan}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#05070B" },
  container: { flex: 1, padding: 16, gap: 12 },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#232734",
    backgroundColor: "#0D1016",
    padding: 14,
    gap: 6,
  },
  title: { color: "#F5F7FA", fontSize: 16, fontWeight: "800" },
  text: { color: "#D2D8E1", fontSize: 13 },
});
