import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { width } = Dimensions.get("window");

type Props = {
  onClose: () => void;
};

export default function CreateModal({ onClose }: Props) {
  const tools = [
    { label: "Premium", icon: "trophy", colors: ["#FACC15", "#F59E0B"] as const },
    { label: "Journal Nutri", icon: "leaf", colors: ["#34D399", "#10B981"] as const },
    { label: "Courses", icon: "cart", colors: ["#22C55E", "#16A34A"] as const },
    { label: "Scan Frigo", icon: "restaurant", colors: ["#EC4899", "#DB2777"] as const },

    { label: "Scan IA", icon: "camera", colors: ["#6366F1", "#8B5CF6"] as const },
    { label: "Stats", icon: "trending-up", colors: ["#A855F7", "#EC4899"] as const },
    { label: "Objectifs", icon: "flag", colors: ["#F43F5E", "#EC4899"] as const },
    { label: "Trophées", icon: "medal", colors: ["#F59E0B", "#EA580C"] as const },

    { label: "Communauté", icon: "people", colors: ["#F43F5E", "#BE185D"] as const },
    { label: "Mes Recettes", icon: "book", colors: ["#EC4899", "#A855F7"] as const },
  ];

  return (
    <View style={styles.overlay}>
      {/* BACKDROP */}
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={onClose}
      />

      {/* MODAL CONTAINER */}
      <View style={styles.container}>
        {/* HANDLE */}
        <View style={styles.handle} />

        {/* HEADER */}
        <View style={styles.headerRow}>
          <View style={styles.line} />
          <Text style={styles.title}>OUTILS</Text>
          <View style={styles.line} />
        </View>

        {/* GRID */}
        <ScrollView
          contentContainerStyle={styles.grid}
          showsVerticalScrollIndicator={false}
        >
          {tools.map((item, index) => (
            <TouchableOpacity key={index} style={styles.cardWrapper}>
              <LinearGradient
                colors={item.colors}
                style={styles.iconCard}
              >
                <Ionicons
                  name={item.icon as any}
                  size={24}
                  color="#FFFFFF"
                />
              </LinearGradient>

              <Text style={styles.label}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "flex-end",
  },

  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)", // darker blur effect
  },

  container: {
    backgroundColor: "#081A32",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 15,
    paddingHorizontal: 20,
    paddingBottom: 30,
    height: "78%",
  },

  handle: {
    width: 60,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#6B7280",
    alignSelf: "center",
    marginBottom: 20,
    opacity: 0.6,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },

  line: {
    height: 2,
    width: 50,
    backgroundColor: "#7C3AED",
    opacity: 0.6,
  },

  title: {
    color: "#C084FC",
    fontWeight: "600",
    marginHorizontal: 15,
    letterSpacing: 2,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  cardWrapper: {
    width: width / 4 - 20,
    alignItems: "center",
    marginBottom: 30,
  },

  iconCard: {
    width: 60,
    height: 60,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  label: {
    color: "#E5E7EB",
    fontSize: 12,
    textAlign: "center",
  },
});
