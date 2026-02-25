import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface Props {
  title: string;
  subtitle: string;
  image: any;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  onPress: () => void;
}

export default function MealCard({
  title,
  subtitle,
  image,
  icon,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.92}
      onPress={onPress}
    >
      <ImageBackground
        source={image}
        style={styles.image}
        imageStyle={styles.imageRadius}
      >
        {/* Top Right Icon */}
        <View style={styles.iconContainer}>
          <Ionicons name={icon} size={20} color="white" />
        </View>

        {/* Bottom Gradient Overlay */}
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.88)"] as const}
          style={styles.overlay}
        >
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>

          <View style={styles.button}>
            <Text style={styles.buttonText}>Voir les recettes</Text>
            <Ionicons name="chevron-forward" size={16} color="#111827" />
          </View>
        </LinearGradient>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 386,
    height: 491,
    marginRight: 24,
    borderRadius: 30,
    overflow: "hidden",
  },

  image: {
    flex: 1,
    justifyContent: "space-between",
  },

  imageRadius: {
    borderRadius: 30,
  },

  iconContainer: {
    alignSelf: "flex-end",
    margin: 16,
    backgroundColor: "rgba(255,255,255,0.25)",
    padding: 10,
    borderRadius: 22,
  },

  overlay: {
    paddingHorizontal: 22,
    paddingBottom: 28,
    paddingTop: 70,
    justifyContent: "flex-end",
  },

  title: {
    color: "white",
    fontSize: 24,
    fontWeight: "700",
  },

  subtitle: {
    color: "#E5E7EB",
    fontSize: 14,
    marginTop: 6,
    marginBottom: 18,
  },

  button: {
    backgroundColor: "white",
    paddingVertical: 11,
    paddingHorizontal: 22,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
  },

  buttonText: {
    color: "#111827",
    fontWeight: "600",
    fontSize: 13,
    marginRight: 6,
  },
});
