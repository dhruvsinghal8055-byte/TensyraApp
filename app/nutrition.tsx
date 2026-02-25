import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import Footer from "../components/footer";
import Header from "../components/header";
import MealCard from "../components/MealCard";

export default function Nutrition() {
  const router = useRouter();

  return (
    <LinearGradient
      colors={["#0B1220", "#0F1B2E"] as const}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <Header />

        <View style={styles.titleContainer}>
          <Text style={styles.title}>Nutrition</Text>
          <Text style={styles.subtitle}>Choisissez votre repas</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
        >
          {/* Petit Déjeuner */}
          <MealCard
            title="Petit-Déjeuner"
            subtitle="Commencez la journée du bon pied"
            image={{
              uri: "https://images.unsplash.com/photo-1525351484163-7529414344d8"
            }}
            icon="cafe-outline"
            onPress={() => router.push("/meal/breakfast")}
          />

          {/* Déjeuner */}
          <MealCard
            title="Déjeuner"
            subtitle="Repas équilibrés et savoureux"
            image={{
              uri: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
            }}
            icon="sunny-outline"
            onPress={() => router.push("/meal/lunch")}
          />

          {/* Dîner */}
          <MealCard
            title="Dîner"
            subtitle="Finissez en beauté"
            image={{
              uri: "https://images.unsplash.com/photo-1551183053-bf91a1d81141"
            }}
            icon="moon-outline"
            onPress={() => router.push("/meal/dinner")}
          />

          {/* Collations */}
          <MealCard
            title="Collations"
            subtitle="Encas sains et gourmands"
            image={{
              uri: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea"
            }}
            icon="nutrition-outline"
            onPress={() => router.push("/meal/snacks")}
          />
        </ScrollView>

        {/* Floating Camera Button */}
        <TouchableOpacity
          style={styles.floatingButton}
          onPress={() => router.push("/camera")}
        >
          <Ionicons name="camera" size={28} color="white" />
        </TouchableOpacity>

        <Footer />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    alignItems: "center",
    marginVertical: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  subtitle: {
    fontSize: 14,
    color: "#9CA3AF",
    marginTop: 6,
  },
  floatingButton: {
    position: "absolute",
    bottom: 95,
    alignSelf: "center",
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#EC4899",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#EC4899",
    shadowOpacity: 0.6,
    shadowRadius: 15,
    elevation: 10,
  },
});
