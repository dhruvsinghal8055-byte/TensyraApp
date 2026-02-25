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

export default function CameraScreen() {
  const router = useRouter();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/nutrition");
    }
  };

  return (
    <LinearGradient
      colors={["#0B1220", "#1B1F4B", "#2E2A6D"] as const}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0.7 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>
          
          {/* HEADER */}
          <View style={styles.header}>
            <TouchableOpacity onPress={handleBack}>
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>

            <Text style={styles.title}>Scanner IA</Text>

            <View style={styles.sparkle}>
              <Ionicons name="sparkles" size={18} color="#C4B5FD" />
            </View>
          </View>

          {/* INFO BAR */}
          <View style={styles.infoBar}>
            <Text style={styles.infoText}>
              📸 2/2 scans restants aujourd'hui
            </Text>
          </View>

          {/* PREMIUM */}
          <LinearGradient
            colors={["#6B4226", "#7C3AED", "#EC4899"] as const}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.premiumBanner}
          >
            <View style={styles.premiumLeft}>
              <View style={styles.starBox}>
                <Ionicons name="star" size={18} color="#FBBF24" />
              </View>

              <View>
                <Text style={styles.premiumTitle}>Passer Premium</Text>
                <Text style={styles.premiumSub}>
                  9 photos, analyses illimitées, et plus !
                </Text>
              </View>
            </View>

            <Ionicons name="sparkles" size={18} color="#FBBF24" />
          </LinearGradient>

          {/* MODES */}
          <Text style={styles.sectionTitle}>⚡ Modes de scan</Text>

          <View style={styles.grid}>
            {renderMode("camera", "Photo", "#A78BFA")}
            {renderMode("barcode", "Code-barre", "#38BDF8")}
            {renderMode("eye", "Portions AR", "#22C55E")}
            {renderMode("flash", "Ajout Rapide", "#F472B6")}
          </View>

          {/* OUTILS IA */}
          <Text style={styles.sectionTitle}>⭐ Outils IA</Text>

          <View style={styles.toolsGrid}>
            {renderToolCard(
              "book-outline",
              "Scan Frigo",
              "Recettes avec tes ingrédients",
              ["#3B2F4A", "#4C2A3F"],
              "#FB923C"
            )}

            {renderToolCard(
              "cart-outline",
              "Épicier IA",
              "Génère ta liste de courses",
              ["#12343B", "#1E3A3F"],
              "#2DD4BF"
            )}
          </View>

          {/* GALLERY BUTTON */}
          <TouchableOpacity style={styles.galleryButton}>
            <Ionicons name="image" size={18} color="#C4B5FD" />
            <Text style={styles.galleryText}>
              Choisir depuis la galerie
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { padding: 22 },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },

  title: { color: "white", fontSize: 22, fontWeight: "600" },

  sparkle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "rgba(167,139,250,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },

  infoBar: {
    backgroundColor: "rgba(255,255,255,0.08)",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 24,
    marginBottom: 24,
  },

  infoText: { color: "#E5E7EB", fontSize: 13 },

  premiumBanner: {
    borderRadius: 22,
    padding: 20,
    marginBottom: 32,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  premiumLeft: { flexDirection: "row", alignItems: "center" },

  starBox: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: "rgba(251,191,36,0.18)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  premiumTitle: { color: "#FBBF24", fontWeight: "700", fontSize: 16 },
  premiumSub: { color: "#FDE68A", fontSize: 13, marginTop: 4 },

  sectionTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 18,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 30,
  },

  toolsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 28,
  },

  galleryButton: {
    borderWidth: 1,
    borderColor: "#5B21B6",
    paddingVertical: 18,
    borderRadius: 22,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  galleryText: {
    color: "#C4B5FD",
    marginLeft: 8,
    fontWeight: "500",
  },
});

/* ================= HELPERS ================= */

function renderMode(
  icon: React.ComponentProps<typeof Ionicons>["name"],
  label: string,
  color: string
) {
  return (
    <View
      style={{
        width: "48%",
        borderRadius: 24,
        paddingVertical: 34,
        marginBottom: 18,
        alignItems: "center",
        backgroundColor: "rgba(255,255,255,0.06)",
      }}
    >
      <Ionicons name={icon} size={28} color={color} />
      <Text style={{ color: "white", marginTop: 12 }}>
        {label}
      </Text>
    </View>
  );
}

function renderToolCard(
  icon: React.ComponentProps<typeof Ionicons>["name"],
  title: string,
  sub: string,
  gradientColors: readonly [string, string],
  iconColor: string
) {
  return (
    <LinearGradient
      colors={gradientColors}
      style={{
        width: "48%",
        borderRadius: 24,
        padding: 20,
      }}
    >
      <View
        style={{
          width: 42,
          height: 42,
          borderRadius: 14,
          backgroundColor: "rgba(255,255,255,0.1)",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 14,
        }}
      >
        <Ionicons name={icon} size={20} color={iconColor} />
      </View>

      <Text style={{ color: "white", fontWeight: "600" }}>
        {title}
      </Text>

      <Text style={{ color: "#9CA3AF", marginTop: 6, fontSize: 12 }}>
        {sub}
      </Text>
    </LinearGradient>
  );
}
