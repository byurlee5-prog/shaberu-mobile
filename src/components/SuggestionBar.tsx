import React from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  translated: string;
  pronunciation: string;
  suggestions: string[];
  onSelect: (value: string) => void;
};

export default function SuggestionBar({
  value,
  onChangeText,
  translated,
  pronunciation,
  suggestions,
  onSelect,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>지금 써먹기 좋은 표현</Text>

      <View style={styles.row}>
        <View style={styles.inputBox}>
          <Text style={styles.label}>입력</Text>
          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder="단어나 짧은 표현"
            placeholderTextColor="#667085"
            style={styles.input}
          />
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.label}>번역 · 발음</Text>
          <Text numberOfLines={1} style={styles.resultMain}>
            {translated || "추천 결과"}
          </Text>
          <Text numberOfLines={1} style={styles.resultSub}>
            {pronunciation || "pronunciation"}
          </Text>
        </View>
      </View>

      <View style={styles.quickRow}>
        {suggestions.slice(0, 4).map((item) => (
          <Pressable key={item} style={styles.quickChip} onPress={() => onSelect(item)}>
            <Text style={styles.quickText}>{item}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#232734",
    backgroundColor: "#0D1016",
    padding: 10,
    gap: 8,
  },
  title: {
    color: "#F5F7FA",
    fontSize: 13,
    fontWeight: "800",
  },
  row: {
    flexDirection: "row",
    gap: 8,
  },
  inputBox: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: "#121722",
    padding: 10,
    minHeight: 62,
  },
  resultBox: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: "#121722",
    padding: 10,
    minHeight: 62,
  },
  label: {
    color: "#95A0B3",
    fontSize: 10,
    fontWeight: "700",
    marginBottom: 6,
  },
  input: {
    color: "#F5F7FA",
    fontSize: 14,
    paddingVertical: 0,
  },
  resultMain: {
    color: "#F5F7FA",
    fontSize: 14,
    fontWeight: "800",
  },
  resultSub: {
    color: "#90BAFF",
    fontSize: 11,
    marginTop: 4,
  },
  quickRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  quickChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#2A3140",
    backgroundColor: "#121722",
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  quickText: {
    color: "#DDE4EE",
    fontSize: 11,
    fontWeight: "700",
  },
});
