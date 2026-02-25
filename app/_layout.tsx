import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* Main Tabs */}
      <Stack.Screen name="(tabs)" />

      {/* Transparent Popup Modal */}
      <Stack.Screen
        name="create"
        options={{
          presentation: "transparentModal",
          animation: "fade",
          contentStyle: {
            backgroundColor: "transparent", // VERY IMPORTANT
          },
        }}
      />
    </Stack>
  );
}
