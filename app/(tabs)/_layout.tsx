import { Tabs } from "expo-router";
import { Text } from "react-native";

import { theme } from "@/constants/theme";

export const unstable_settings = {
  initialRouteName: "categories",
};

function TabLabel({ label, color }: { label: string; color: string }) {
  return <Text style={{ color, fontSize: 18 }}>{label}</Text>;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.cta,
        tabBarInactiveTintColor: "#9A979B",
        tabBarStyle: {
          backgroundColor: theme.background,
          borderTopColor: theme.line,
          height: 64,
          paddingTop: 6,
          paddingBottom: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <TabLabel label="⌂" color={String(color)} />,
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{
          title: "Categories",
          tabBarIcon: ({ color }) => <TabLabel label="▦" color={String(color)} />,
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: "Orders",
          tabBarIcon: ({ color }) => <TabLabel label="☰" color={String(color)} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <TabLabel label="☺" color={String(color)} />,
        }}
      />
    </Tabs>
  );
}
