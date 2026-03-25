import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export type Participant = {
  id: string;
  name: string;
  flag: string;
  avatar?: string;
  isHost?: boolean;
  isMuted?: boolean;
  reaction?: string;
};

export type Listener = {
  id: string;
  name: string;
  avatar?: string;
};

type Props = {
  participants: Participant[];
  listeners: Listener[];
};

const flagMap: Record<string, string> = {
  JP: "🇯🇵",
  EN: "🇺🇸",
  KR: "🇰🇷",
  CH: "🇨🇳",
  VN: "🇻🇳",
  TH: "🇹🇭",
  FR: "🇫🇷",
  ES: "🇪🇸",
  DE: "🇩🇪",
  PT: "🇵🇹",
  IT: "🇮🇹",
};

export default function ParticipantGrid({ participants, listeners }: Props) {
  const padded = [...participants];
  while (padded.length < 8) padded.push({ id: `empty-${padded.length}`, name: "", flag: "JP" });

  return (
    <View style={styles.wrap}>
      <View style={styles.grid}>
        {padded.slice(0, 8).map((item) => {
          const isEmpty = !item.name;
          return (
            <View key={item.id} style={[styles.card, isEmpty && styles.empty]}>
              {!!item.isHost && <Text style={styles.hostBadge}>HOST</Text>}
              {!isEmpty && (
                <>
                  <View style={styles.avatarWrap}>
                    <Text style={styles.avatar}>{item.avatar || "🙂"}</Text>
                    {!!item.reaction && <Text style={styles.reaction}>{item.reaction}</Text>}
                  </View>
                  <View style={styles.footer}>
                    <Text numberOfLines={1} style={styles.name}>{item.name}</Text>
                    <Text style={styles.flag}>{flagMap[item.flag] || "🏳️"}</Text>
                  </View>
                  {!!item.isMuted && (
                    <View style={styles.mutedPill}>
                      <Text style={styles.mutedText}>mute</Text>
                    </View>
                  )}
                </>
              )}
            </View>
          );
        })}
      </View>

      <View style={styles.listenerSection}>
        <Text style={styles.listenerTitle}>함께 듣고 있는 사람들 {listeners.length}</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.listenerRow}>
          {listeners.map((item) => (
            <View key={item.id} style={styles.listenerChip}>
              <Text style={styles.listenerAvatar}>{item.avatar || "🙂"}</Text>
              <Text numberOfLines={1} style={styles.listenerName}>{item.name}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#232734",
    backgroundColor: "#0D1016",
    padding: 10,
    gap: 8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 6,
  },
  card: {
    width: "23.4%",
    aspectRatio: 0.88,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#232734",
    backgroundColor: "#10131A",
    paddingTop: 10,
    paddingHorizontal: 7,
    paddingBottom: 6,
    position: "relative",
    overflow: "visible",
  },
  empty: {
    opacity: 0.14,
  },
  hostBadge: {
    position: "absolute",
    left: -6,
    top: -8,
    backgroundColor: "#F7D66B",
    color: "#10131A",
    fontSize: 8,
    fontWeight: "900",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 999,
    transform: [{ rotate: "-12deg" }],
    zIndex: 3,
  },
  avatarWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  avatar: {
    fontSize: 22,
  },
  reaction: {
    position: "absolute",
    right: -2,
    top: -2,
    fontSize: 14,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 4,
    marginTop: 4,
  },
  name: {
    flex: 1,
    color: "#F5F7FA",
    fontSize: 10,
    fontWeight: "700",
  },
  flag: {
    fontSize: 12,
  },
  mutedPill: {
    position: "absolute",
    top: 6,
    right: 5,
    backgroundColor: "#182133",
    borderWidth: 1,
    borderColor: "#6E9CFF",
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 999,
  },
  mutedText: {
    color: "#E0E9FF",
    fontSize: 8,
    fontWeight: "800",
    textTransform: "uppercase",
  },
  listenerSection: {
    gap: 5,
  },
  listenerTitle: {
    color: "#9AA4B2",
    fontSize: 10,
    fontWeight: "700",
  },
  listenerRow: {
    gap: 7,
    paddingRight: 6,
  },
  listenerChip: {
    minWidth: 64,
    maxWidth: 82,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#232734",
    backgroundColor: "#111722",
    paddingHorizontal: 8,
    paddingVertical: 5,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  listenerAvatar: {
    fontSize: 11,
  },
  listenerName: {
    color: "#DCE2EA",
    fontSize: 10,
    flexShrink: 1,
  },
});
