import { Ionicons } from "@expo/vector-icons";
import { router, usePathname } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import CreateModal from "./CreateModal";

export default function Footer() {
  const pathname = usePathname();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const isActive = (route: string) => pathname === route;

  return (
    <>
      <View style={styles.wrapper}>
        <View style={styles.container}>

          {/* ACCUEIL */}
          <TouchableOpacity
            style={styles.tab}
            onPress={() => router.replace("/(tabs)")}
          >
            <Ionicons
              name="home"
              size={22}
              color={isActive("/(tabs)") ? "#F59E0B" : "#6B7280"}
            />
            <Text
              style={[
                styles.label,
                isActive("/(tabs)") && styles.activeLabel,
              ]}
            >
              Accueil
            </Text>
          </TouchableOpacity>

          {/* PROGRAMMES */}
          <TouchableOpacity
            style={styles.tab}
            onPress={() => router.replace("/(tabs)/programme")}
          >
            <Ionicons
              name="trophy-outline"
              size={24}
              color={
                isActive("/(tabs)/programme")
                  ? "#F59E0B"
                  : "#6B7280"
              }
            />
            <Text
              style={[
                styles.label,
                isActive("/(tabs)/programme") &&
                  styles.activeLabel,
              ]}
            >
              Programmes
            </Text>
          </TouchableOpacity>

          {/* CENTER BUTTON */}
          <View style={styles.centerWrapper}>
            <TouchableOpacity
              style={styles.centerButton}
              onPress={() => setIsCreateOpen(!isCreateOpen)}
            >
              <Ionicons name="add" size={32} color="#fff" />
            </TouchableOpacity>
          </View>

          {/* NUTRITION */}
          <TouchableOpacity
            style={styles.tab}
            onPress={() => router.replace("/nutrition")}
          >
            <Ionicons
              name="heart-outline"
              size={24}
              color={
                isActive("/(tabs)/nutrition")
                  ? "#F59E0B"
                  : "#6B7280"
              }
            />
            <Text
              style={[
                styles.label,
                isActive("/(tabs)/nutrition") &&
                  styles.activeLabel,
              ]}
            >
              Nutrition
            </Text>
          </TouchableOpacity>

          {/* COACH */}
          <TouchableOpacity
            style={styles.tab}
            onPress={() => router.replace("/(tabs)/coach")}
          >
            <Ionicons
              name="happy-outline"
              size={24}
              color={
                isActive("/(tabs)/coach")
                  ? "#F59E0B"
                  : "#6B7280"
              }
            />
            <Text
              style={[
                styles.label,
                isActive("/(tabs)/coach") &&
                  styles.activeLabel,
              ]}
            >
              Coach
            </Text>
          </TouchableOpacity>

        </View>
      </View>

      {isCreateOpen && (
        <CreateModal onClose={() => setIsCreateOpen(false)} />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    bottom: 22,
    left: 22,
    right: 22,
  },
  container: {
    height: 86,
    borderRadius: 30,
    backgroundColor: "#0B1628",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  tab: {
    alignItems: "center",
  },
  label: {
    fontSize: 12,
    marginTop: 4,
    color: "#6B7280",
  },
  activeLabel: {
    color: "#F59E0B",
    fontWeight: "600",
  },
  centerWrapper: {
    alignItems: "center",
  },
  centerButton: {
    width: 73,
    height: 73,
    borderRadius: 36.5,
    backgroundColor: "#EC4899",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -44,
    elevation: 18,
  },
});
