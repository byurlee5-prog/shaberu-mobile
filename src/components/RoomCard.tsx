import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import type { Room } from "../types/common";
import { roomFlagMap } from "../mock/data";
import { colors } from "../theme/colors";

function Stat({ label, value }: { label: string; value: string }) {
  return <View style={styles.stat}><Text style={styles.statLabel}>{label}</Text><Text style={styles.statValue}>{value}</Text></View>;
}

export function RoomCard({ room, onPress }: { room: Room; onPress: () => void }) {
  return (
    <Pressable style={styles.wrap} onPress={onPress}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <View style={styles.badges}>
            <View style={styles.langBadge}><Text style={styles.langBadgeText}>{roomFlagMap[room.lang]} {room.lang}</Text></View>
            <View style={styles.policyBadge}><Text style={styles.policyText}>{room.blocked}</Text></View>
          </View>
          <Text style={styles.title} numberOfLines={1}>{room.title}</Text>
          <Text style={styles.subtitle}>{room.subtitle}</Text>
        </View>
        <View style={styles.enterBtn}><Text style={styles.enterText}>입장</Text></View>
      </View>
      <View style={styles.statsRow}>
        <Stat label="Speaker" value={`${room.speakers}/8`} />
        <Stat label="Listener" value={`${room.listeners}`} />
        <Stat label="Host" value={room.host} />
      </View>
      <View style={styles.topicRow}><Text style={styles.topicText}>주제: {room.topic}</Text><Text style={styles.tagText}>#{room.tags[0]}</Text></View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { backgroundColor: "#171717", borderWidth: 1, borderColor: colors.border, borderRadius: 28, padding: 16 },
  header: { flexDirection: "row", gap: 12, marginBottom: 12 },
  badges: { flexDirection: "row", gap: 8, marginBottom: 8, flexWrap: "wrap" },
  langBadge: { borderWidth: 1, borderColor: "#4b5563", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  langBadgeText: { color: "#f9fafb", fontSize: 11, fontWeight: "700" },
  policyBadge: { borderWidth: 1, borderColor: colors.border, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, backgroundColor: colors.bg },
  policyText: { color: colors.subtext, fontSize: 11 },
  title: { color: colors.text, fontSize: 15, fontWeight: "700", marginBottom: 4 },
  subtitle: { color: colors.subtext, fontSize: 14 },
  enterBtn: { backgroundColor: colors.white, alignSelf: "flex-start", paddingHorizontal: 12, paddingVertical: 10, borderRadius: 16 },
  enterText: { color: colors.black, fontSize: 13, fontWeight: "700" },
  statsRow: { flexDirection: "row", gap: 8 },
  stat: { flex: 1, backgroundColor: colors.bg, borderRadius: 16, padding: 12 },
  statLabel: { color: colors.muted, fontSize: 11, marginBottom: 4 },
  statValue: { color: colors.text, fontSize: 13, fontWeight: "700" },
  topicRow: { marginTop: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bg, borderRadius: 16, paddingHorizontal: 12, paddingVertical: 10, flexDirection: "row", justifyContent: "space-between" },
  topicText: { color: colors.subtext, fontSize: 12 },
  tagText: { color: colors.muted, fontSize: 12 },
});
