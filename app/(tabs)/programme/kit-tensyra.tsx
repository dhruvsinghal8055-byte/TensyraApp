import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function KitTensyra() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("Tout");

  const programs = [
    {
      title: "Push Pull Legs",
      duration: "4 semaines",
      level: "Intermédiaire",
      border: "#3B82F6",
      icon: "barbell-outline",
    },
    {
      title: "Full Body Transformation",
      duration: "8 semaines",
      level: "Débutant",
      border: "#F97316",
      icon: "flame-outline",
    },
    {
      title: "Booty Builder",
      duration: "6 semaines",
      level: "Intermédiaire",
      border: "#EC4899",
      icon: "fitness-outline",
    },
    {
      title: "Upper/Lower Split",
      duration: "12 semaines",
      level: "Avancé",
      border: "#8B5CF6",
      icon: "trophy-outline",
    },
    {
      title: "30 Days Abs Challenge",
      duration: "30 jours",
      level: "Intermédiaire",
      border: "#10B981",
      icon: "flash-outline",
    },
    {
      title: "Strength Master",
      duration: "16 semaines",
      level: "Avancé",
      border: "#F59E0B",
      icon: "thunderstorm-outline",
    },
    {
      title: "Home Starter",
      duration: "6 semaines",
      level: "Débutant",
      border: "#38BDF8",
      icon: "home-outline",
    },
    {
      title: "Athletic Performance",
      duration: "8 semaines",
      level: "Avancé",
      border: "#F43F5E",
      icon: "walk-outline",
    },
  ];

  const filteredPrograms =
    activeFilter === "Tout"
      ? programs
      : programs.filter((p) => p.level === activeFilter);

  return (
    <LinearGradient colors={["#071B3A", "#050F24"]} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* BACK BUTTON */}
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        {/* HERO IMAGE */}
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
            }}
            style={styles.productImage}
          />
        </View>

        {/* TITLE */}
        <Text style={styles.title}>
          Kit Tensyra <Text style={styles.pro}>Pro</Text>
        </Text>

        <Text style={styles.subtitle}>
          L'équipement ultime pour transformer votre corps à la maison.
          80+ exercices, 8 programmes.
        </Text>

        {/* ORDER BUTTON */}
        <TouchableOpacity style={styles.orderButton}>
          <Ionicons name="cart-outline" size={18} color="#fff" />
          <Text style={styles.orderText}> Commander 45€</Text>
        </TouchableOpacity>

        <Text style={styles.discount}>
          -10% Remise Premium appliquée
        </Text>

        {/* FEATURES */}
        <View style={styles.featuresRow}>
          <View style={[styles.featureCard, { borderColor: "#F59E0B" }]}>
            <Ionicons name="flash" size={18} color="#FACC15" />
            <Text style={styles.featureTitle}>2x Gains</Text>
            <Text style={styles.featureSub}>Efficacité</Text>
          </View>

          <View style={[styles.featureCard, { borderColor: "#8B5CF6" }]}>
            <Ionicons name="calendar-outline" size={18} color="#C084FC" />
            <Text style={styles.featureTitle}>8 Progs</Text>
            <Text style={styles.featureSub}>Inclus</Text>
          </View>

          <View style={[styles.featureCard, { borderColor: "#EC4899" }]}>
            <Ionicons name="barbell-outline" size={18} color="#F472B6" />
            <Text style={styles.featureTitle}>80+ Exos</Text>
            <Text style={styles.featureSub}>Variété</Text>
          </View>

          <View style={[styles.featureCard, { borderColor: "#10B981" }]}>
            <Ionicons name="trophy-outline" size={18} color="#34D399" />
            <Text style={styles.featureTitle}>Suivi</Text>
            <Text style={styles.featureSub}>Complet</Text>
          </View>
        </View>

        {/* PROGRAMMES TITLE */}
        <Text style={styles.sectionTitle}>⚡ Programmes</Text>

        {/* FILTERS */}
        <View style={styles.filters}>
          {["Tout", "Débutant", "Intermédiaire", "Avancé"].map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setActiveFilter(item)}
              style={
                activeFilter === item
                  ? styles.activeFilter
                  : styles.filter
              }
            >
              <Text
                style={
                  activeFilter === item
                    ? styles.activeFilterText
                    : styles.filterText
                }
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* PROGRAM CARDS */}
        <View style={styles.grid}>
          {filteredPrograms.map((item, index) => (
            <View
              key={index}
              style={[styles.card, { borderColor: item.border }]}
            >
              <View style={styles.cardLeft}>
                <View
                  style={[
                    styles.iconBox,
                    { backgroundColor: item.border },
                  ]}
                >
                  <Ionicons name={item.icon as any} size={20} color="#fff" />
                </View>

                <View style={{ marginLeft: 14 }}>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardMeta}>
                    {item.duration} • {item.level}
                  </Text>
                </View>
              </View>

              <View style={styles.cardRight}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>⚡ 2x</Text>
                </View>

                <TouchableOpacity>
                  <Text style={styles.startText}>Commencer ›</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  backButton: {
    marginTop: 60,
    marginLeft: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
  },

  imageContainer: {
    alignItems: "center",
    marginTop: 20,
  },

  productImage: {
    width: 260,
    height: 200,
    borderRadius: 16,
  },

  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 20,
  },

  pro: { color: "#F59E0B" },

  subtitle: {
    color: "#9CA3AF",
    textAlign: "center",
    marginTop: 10,
    paddingHorizontal: 40,
  },

  orderButton: {
    flexDirection: "row",
    backgroundColor: "#F97316",
    alignSelf: "center",
    marginTop: 25,
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 30,
    alignItems: "center",
  },

  orderText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  discount: {
    color: "#22C55E",
    textAlign: "center",
    marginTop: 10,
    fontSize: 13,
  },

  featuresRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 40,
    paddingHorizontal: 10,
  },

  featureCard: {
    width: 80,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
  },

  featureTitle: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
    marginTop: 6,
  },

  featureSub: {
    color: "#9CA3AF",
    fontSize: 11,
    marginTop: 2,
  },

  sectionTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginTop: 50,
    marginLeft: 20,
  },

  filters: {
    flexDirection: "row",
    marginTop: 15,
    paddingHorizontal: 20,
    gap: 10,
  },

  activeFilter: {
    backgroundColor: "#F97316",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },

  activeFilterText: {
    color: "#fff",
    fontWeight: "600",
  },

  filter: {
    backgroundColor: "#1E293B",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },

  filterText: {
    color: "#9CA3AF",
  },

  grid: {
    paddingHorizontal: 20,
    marginTop: 25,
  },

  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0E223F",
    padding: 20,
    borderRadius: 20,
    marginBottom: 18,
    borderWidth: 2,
  },

  cardLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  cardTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  cardMeta: {
    color: "#9CA3AF",
    marginTop: 4,
    fontSize: 13,
  },

  cardRight: {
    alignItems: "flex-end",
  },

  badge: {
    backgroundColor: "#F97316",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 10,
  },

  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
  },

  startText: {
    color: "#FACC15",
    fontWeight: "600",
  },
});
