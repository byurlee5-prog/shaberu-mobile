import React from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
};

export default function ChatComposer({ value, onChangeText, onSend }: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.inputWrap}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder="메시지 입력"
          placeholderTextColor="#667085"
          multiline
          style={styles.input}
          textAlignVertical="top"
        />
      </View>
      <Pressable style={styles.sendButton} onPress={onSend}>
        <Text style={styles.sendText}>전송</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
  },
  inputWrap: {
    flex: 1,
    minHeight: 56,
    maxHeight: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#232734",
    backgroundColor: "#0D1016",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  input: {
    flex: 1,
    color: "#F5F7FA",
    fontSize: 14,
    lineHeight: 18,
    maxHeight: 38,
  },
  sendButton: {
    width: 70,
    height: 56,
    borderRadius: 14,
    backgroundColor: "#EEF2F7",
    alignItems: "center",
    justifyContent: "center",
  },
  sendText: {
    color: "#111827",
    fontWeight: "800",
    fontSize: 14,
  },
});
