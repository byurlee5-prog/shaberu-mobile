import React, { useEffect, useRef } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export type ChatMessage = {
  id: string;
  sender: string;
  text: string;
  mine?: boolean;
};

type Props = {
  messages: ChatMessage[];
};

export default function ChatList({ messages }: Props) {
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 30);
    return () => clearTimeout(t);
  }, [messages]);

  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>채팅</Text>
      <ScrollView
        ref={scrollRef}
        style={styles.list}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        nestedScrollEnabled
        showsVerticalScrollIndicator
      >
        {messages.map((item) => (
          <View
            key={item.id}
            style={[styles.bubble, item.mine ? styles.mine : styles.other]}
          >
            <Text style={styles.sender}>{item.sender}</Text>
            <Text style={styles.text}>{item.text}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#232734",
    backgroundColor: "#0D1016",
    padding: 10,
    minHeight: 120,
  },
  title: {
    color: "#F5F7FA",
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 8,
  },
  list: {
    flex: 1,
  },
  content: {
    gap: 8,
    paddingBottom: 4,
  },
  bubble: {
    maxWidth: "86%",
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  mine: {
    alignSelf: "flex-end",
    backgroundColor: "#1B2332",
  },
  other: {
    alignSelf: "flex-start",
    backgroundColor: "#141924",
  },
  sender: {
    color: "#8FA3C9",
    fontSize: 10,
    fontWeight: "700",
    marginBottom: 3,
  },
  text: {
    color: "#F5F7FA",
    fontSize: 13,
    lineHeight: 18,
  },
});
