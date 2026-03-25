import React, { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

export type ReactionType = "👏" | "😂" | "❤️" | "🔥";

type Props = {
  muted: boolean;
  onToggleMute: () => void;
  onPickReaction: (reaction: ReactionType) => void;
};

const REACTIONS: ReactionType[] = ["👏", "😂", "❤️", "🔥"];

export default function VoiceActionBar({
  muted,
  onToggleMute,
  onPickReaction,
}: Props) {
  const [open, setOpen] = useState(false);

  const handlePick = (reaction: ReactionType) => {
    onPickReaction(reaction);
    setOpen(false);
  };

  return (
    <View style={styles.row}>
      <Pressable style={styles.secondary} onPress={() => setOpen(true)}>
        <Text style={styles.secondaryText}>리액션</Text>
      </Pressable>

      <Pressable
        style={[styles.secondary, muted && styles.secondaryActive]}
        onPress={onToggleMute}
      >
        <Text style={[styles.secondaryText, muted && styles.secondaryTextActive]}>
          {muted ? "마이크 OFF" : "마이크 ON"}
        </Text>
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={styles.sheet}>
            {REACTIONS.map((item) => (
              <Pressable key={item} style={styles.reactionButton} onPress={() => handlePick(item)}>
                <Text style={styles.reactionEmoji}>{item}</Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 8,
  },
  secondary: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2A3140",
    backgroundColor: "#121722",
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryActive: {
    borderColor: "#88A8FF",
    backgroundColor: "#162033",
  },
  secondaryText: {
    color: "#E5E7EB",
    fontSize: 13,
    fontWeight: "800",
  },
  secondaryTextActive: {
    color: "#DDE8FF",
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 120,
  },
  sheet: {
    flexDirection: "row",
    gap: 12,
    borderRadius: 18,
    backgroundColor: "#0F1420",
    borderWidth: 1,
    borderColor: "#273142",
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  reactionButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#151B27",
    alignItems: "center",
    justifyContent: "center",
  },
  reactionEmoji: {
    fontSize: 24,
  },
});
