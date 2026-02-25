import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import Footer from "../../components/footer";
import Header from "../../components/header";

export default function MealScreen() {
  const router = useRouter();
  const { type, all } = useLocalSearchParams();

  /* ================= MEAL CONFIG (PUBLIC IMAGES) ================= */

  const mealConfig = {
    breakfast: {
      title: "Petit-Déjeuner",
      subtitle: "Commencez la journée du bon pied",
      image: {
        uri: "https://images.unsplash.com/photo-1525351484163-7529414344d8",
      },
      gradient: ["rgba(255,165,0,0.85)", "rgba(255,140,0,0.6)"] as const,
    },
    lunch: {
      title: "Déjeuner",
      subtitle: "Repas équilibrés et savoureux",
      image: {
        uri: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      },
      gradient: ["rgba(34,197,94,0.85)", "rgba(16,185,129,0.6)"] as const,
    },
    dinner: {
      title: "Dîner",
      subtitle: "Finissez en beauté",
      image: {
        uri: "https://images.unsplash.com/photo-1551183053-bf91a1d81141",
      },
      gradient: ["rgba(99,102,241,0.85)", "rgba(79,70,229,0.6)"] as const,
    },
    snacks: {
      title: "Collations",
      subtitle: "Encas sains et gourmands",
      image: {
        uri: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea",
      },
      gradient: ["rgba(236,72,153,0.85)", "rgba(219,39,119,0.6)"] as const,
    },
  } as const;

  const meal = mealConfig[type as keyof typeof mealConfig];
  if (!meal) return null;

  const showAllRecipes = all === "true";

  /* ================= UI ================= */

  return (
    <View style={styles.container}>
      <Header />

      {/* HERO */}
      <ImageBackground source={meal.image} style={styles.hero}>
        <LinearGradient colors={meal.gradient} style={styles.heroOverlay}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.push("/nutrition")}
          >
            <Ionicons name="arrow-back" size={20} color="white" />
          </TouchableOpacity>

          <View>
            <Text style={styles.heroTitle}>{meal.title}</Text>
            <Text style={styles.heroSubtitle}>{meal.subtitle}</Text>
          </View>
        </LinearGradient>
      </ImageBackground>

      <View style={styles.content}>
        {/* NORMAL MODE */}
        {!showAllRecipes && (
          <>
            <Text style={styles.sectionTitle}>
              Choisis ton régime alimentaire
            </Text>

            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.tousCard}
              onPress={() => router.push(`/meal/${type}?all=true`)}
            >
              <ImageBackground
                source={meal.image}
                style={styles.tousImage}
                imageStyle={{ borderRadius: 18 }}
              >
                <LinearGradient
                  colors={["rgba(0,0,0,0.6)", "rgba(0,0,0,0.9)"]}
                  style={styles.tousOverlay}
                >
                  <View style={styles.tousLeft}>
                    <Ionicons
                      name="restaurant-outline"
                      size={20}
                      color="white"
                    />
                    <View style={{ marginLeft: 10 }}>
                      <Text style={styles.tousTitle}>Tous</Text>
                      <Text style={styles.tousSub}>0 recette</Text>
                    </View>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color="white"
                  />
                </LinearGradient>
              </ImageBackground>
            </TouchableOpacity>
          </>
        )}

        {/* ALL MODE */}
        {showAllRecipes && (
          <>
            <Text style={styles.sectionTitle}>
              0 nutrition_recipe_available_singular
            </Text>

            <Text style={styles.emptyText}>
              ✨ De nouvelles recettes arrivent bientôt...
            </Text>

            <TouchableOpacity style={styles.favoriteButton}>
              <Ionicons name="heart" size={16} color="#EF4444" />
              <Text style={styles.favoriteText}>Mes favoris</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* CAMERA BUTTON */}
      <TouchableOpacity
        style={styles.camera}
        onPress={() => router.push("/camera")}
      >
        <Ionicons name="camera" size={22} color="white" />
      </TouchableOpacity>

      <Footer />
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#07142B",
  },

  hero: {
    height: 240,
  },

  heroOverlay: {
    flex: 1,
    padding: 24,
    justifyContent: "flex-end",
  },

  backButton: {
    position: "absolute",
    top: 30,
    left: 20,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },

  heroTitle: {
    color: "white",
    fontSize: 28,
    fontWeight: "700",
  },

  heroSubtitle: {
    color: "white",
    marginTop: 6,
    opacity: 0.9,
  },

  content: {
    padding: 24,
    flex: 1,
  },

  sectionTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 20,
  },

  tousCard: {
    borderRadius: 18,
    overflow: "hidden",
  },

  tousImage: {
    height: 100,
    justifyContent: "center",
  },

  tousOverlay: {
    flex: 1,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  tousLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  tousTitle: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },

  tousSub: {
    color: "#D1D5DB",
    fontSize: 12,
    marginTop: 2,
  },

  emptyText: {
    color: "#9CA3AF",
    marginBottom: 30,
  },

  favoriteButton: {
    backgroundColor: "#4C1D2B",
    padding: 18,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  favoriteText: {
    color: "white",
    marginLeft: 8,
    fontWeight: "600",
  },

  camera: {
    position: "absolute",
    bottom: 100,
    alignSelf: "center",
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#EC4899",
    justifyContent: "center",
    alignItems: "center",
    elevation: 10,
  },
});
