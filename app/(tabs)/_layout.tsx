import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,     // hide default header
        tabBarStyle: { display: "none" }, // 🔥 hide default tab bar
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="programme" />
      <Tabs.Screen name="nutrition" />
      <Tabs.Screen name="progress" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
