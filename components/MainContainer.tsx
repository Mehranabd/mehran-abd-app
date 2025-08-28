// components/MainContainer.tsx
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = { children?: React.ReactNode };

export default function MainContainer({ children }: Props) {
  return (
    <SafeAreaView style={styles.screen} edges={["top", "left", "right"]}>
      <View style={styles.sheet}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F2F5F6" },
  sheet: {
    position: "absolute",
    left: 0,
    right: 0,
    height: "80%",
    bottom: 0, // ← was bottom: tabBarHeight (caused the gap)
    backgroundColor: "#FFFFFF",
    borderRadius: 0,
    elevation: 0,
    shadowOpacity: 0,
  },
});
