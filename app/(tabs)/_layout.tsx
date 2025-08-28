// app/(tabs)/_layout.tsx
import { Tabs } from "expo-router";
import React from "react";
import type { SvgProps } from "react-native-svg";

import CardActive from "@/assets/icons/card-active.svg";
import CardInactive from "@/assets/icons/card-inactive.svg";
import HomeActive from "@/assets/icons/home-active.svg";
import HomeInactive from "@/assets/icons/home-inactive.svg";
import PersonActive from "@/assets/icons/person-active.svg";
import PersonInactive from "@/assets/icons/person-inactive.svg";
import SettingsActive from "@/assets/icons/settings-active.svg";
import SettingsInactive from "@/assets/icons/settings-inactive.svg";
import StarActive from "@/assets/icons/star-active.svg";
import StarInactive from "@/assets/icons/star-inactive.svg";

type IconPair = {
  active: React.ComponentType<SvgProps>;
  inactive: React.ComponentType<SvgProps>;
  title: string;
};

const ICON_MAP: Record<string, IconPair> = {
  profile: { active: PersonActive, inactive: PersonInactive, title: "Profile" },
  explore: { active: CardActive, inactive: CardInactive, title: "Wallet" },
  index: { active: HomeActive, inactive: HomeInactive, title: "Home" },
  reward: { active: StarActive, inactive: StarInactive, title: "Rewards" },
  setting: {
    active: SettingsActive,
    inactive: SettingsInactive,
    title: "Settings",
  },
};

export default function TabsLayout() {
  return (
    <Tabs
      initialRouteName="index"
      // IMPORTANT: remove extra safe-area padding from content + tab bar
      screenOptions={({ route }) => {
        const conf = ICON_MAP[route.name] ?? ICON_MAP.index;
        const ActiveIcon = conf.active;
        const InactiveIcon = conf.inactive;

        return {
          headerShown: false,
          tabBarShowLabel: false,

          // Kill the extra bottom inset on the tab bar itself
          safeAreaInsets: { bottom: 0 },

          tabBarStyle: {
            height: 80, // ⬆️ taller nav
            paddingTop: 12,
            paddingBottom: 0, // keep 0 to avoid the gap
            backgroundColor: "#ffffff",

            // top border
            borderTopWidth: 1,
            borderTopColor: "#E2E8F0", // soft gray (tweak to taste)

            // optional cosmetics
            elevation: 0, // Android shadow off (keep if you want a flat look)
          },

          tabBarItemStyle: { flex: 1 },

          tabBarIcon: ({ focused }) =>
            focused ? (
              <ActiveIcon width={24} height={24} />
            ) : (
              <InactiveIcon width={24} height={24} />
            ),

          title: conf.title,
        };
      }}
    >
      <Tabs.Screen name="profile" />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="index" />
      <Tabs.Screen name="reward" />
      <Tabs.Screen name="setting" />
    </Tabs>
  );
}
