import React from "react";
import { View, Pressable, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export function BottomNav({
  current,
  onChange,
}: {
  current: "home" | "notifications" | "create" | "profile";
  onChange: (v: "home" | "notifications" | "create" | "profile") => void;
}) {
  const items = [
    { key: "home" as const, label: "홈", icon: "⌂" },
    { key: "notifications" as const, label: "알림", icon: "◉" },
    { key: "create" as const, label: "방 만들기", icon: "+" },
    { key: "profile" as const, label: "프로필", icon: "◌" },
  ];

  return (
    <View style={styles.wrap}>
      {items.map((item) => {
        const active = current === item.key;
        return (
          <Pressable key={item.key} style={[styles.item, active && styles.itemActive]} onPress={() => onChange(item.key)}>
            <Text style={[styles.icon, active ? styles.iconActive : styles.iconInactive]}>{item.icon}</Text>
            <Text style={[styles.label, active ? styles.active : styles.inactive]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: "#090C12",
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 12,
    gap: 8,
  },
  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderRadius: 18,
    gap: 3,
  },
  itemActive: {
    backgroundColor: "#10141C",
    borderWidth: 1,
    borderColor: "#1F2633",
  },
  icon: {
    fontSize: 14,
    fontWeight: "700",
  },
  iconActive: {
    color: colors.text,
  },
  iconInactive: {
    color: colors.muted,
  },
  label: {
    fontSize: 11,
    fontWeight: "700",
  },
  active: {
    color: colors.text,
  },
  inactive: {
    color: colors.muted,
  },
});
