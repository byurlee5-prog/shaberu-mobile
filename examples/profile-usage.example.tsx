import React from "react";
import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../src/auth/useAuth";

export default function ProfileExample() {
  const { session, updateProfile } = useAuth();

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>프로필</Text>
        <Text style={styles.text}>닉네임: {session.profile.displayName}</Text>
        <Text style={styles.text}>모국어: {session.profile.nativeLanguage}</Text>
        <Text style={styles.text}>학습 언어: {session.profile.learningLanguages.join(", ")}</Text>

        <Pressable
          style={styles.button}
          onPress={() =>
            updateProfile({
              displayName: "형민주인님",
              learningLanguages: ["JP", "EN", "CH"],
            })
          }
        >
          <Text style={styles.buttonText}>프로필 샘플 업데이트</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#05070B" },
  container: { flex: 1, padding: 16, gap: 10 },
  title: { color: "#F5F7FA", fontSize: 18, fontWeight: "800" },
  text: { color: "#D2D8E1", fontSize: 14 },
  button: {
    marginTop: 8,
    height: 46,
    borderRadius: 12,
    backgroundColor: "#EEF2F7",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { color: "#111827", fontSize: 14, fontWeight: "800" },
});
