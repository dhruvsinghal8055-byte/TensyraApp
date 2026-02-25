import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const programmeData: any = {
  "full-body-cardio": {
    title: "Full Body & Cardio",
    subtitle: "Travail global & endurance",
    image:
      "https://images.unsplash.com/photo-1571019613576-2b22c76fd955",
  },
  "core-abdominaux": {
    title: "Core & Abdominaux",
    subtitle: "Sangle abdominale & gainage",
    image:
      "https://images.unsplash.com/photo-1599058917765-a780eda07a3e",
  },
  "bas-du-corps-fessiers": {
    title: "Bas du Corps & Fessiers",
    subtitle: "Jambes & développement fessiers",
    image:
      "https://images.unsplash.com/photo-1594737625785-c4c28c0bdb49",
  },
  "haut-du-corps-posture": {
    title: "Haut du Corps & Posture",
    subtitle: "Bras, épaules & dos",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
  },
  "mobilite-bien-etre": {
    title: "Mobilité & Bien-être",
    subtitle: "Flexibilité & équilibre",
    image:
      "https://images.unsplash.com/photo-1552196563-55cd4e45efb3",
  },
};

export default function ProgrammeDetails() {
  const { slug } = useLocalSearchParams();
  const router = useRouter();

  const data = programmeData[slug as string];

  if (!data) {
    return (
      <View style={styles.notFound}>
        <Text style={{ color: "#fff" }}>Programme not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HERO SECTION */}
        <View style={styles.hero}>
          <Image source={{ uri: data.image }} style={styles.heroImage} />

          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.85)"]}
            style={styles.heroGradient}
          />

          {/* BACK BUTTON */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.push("/programme")}
          >
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>

          {/* TITLE */}
          <View style={styles.heroContent}>
            <Text style={styles.heroTitle}>{data.title}</Text>
            <Text style={styles.heroSub}>{data.subtitle}</Text>

            <View style={styles.tagsRow}>
              <View style={styles.tag}>
                <Text style={styles.tagText}>24 PROGRAMMES</Text>
              </View>
              <View style={styles.tagYellow}>
                <Text style={styles.tagText}>RECOMMANDÉS</Text>
              </View>
              <View style={styles.tagGreen}>
                <Text style={styles.tagText}>DÉBUTANT</Text>
              </View>
            </View>
          </View>
        </View>

        {/* PROGRAM LIST */}
        <View style={styles.listContainer}>
          {[1, 2, 3].map((item) => (
            <View key={item} style={styles.programCard}>
              <Image
                source={{ uri: data.image }}
                style={styles.programImage}
              />

              <View style={styles.programContent}>
                <Text style={styles.programTitle}>
                  Programme 30 Jours
                </Text>

                <Text style={styles.programMeta}>
                  ⏱ 30 jours · 🔥 55 min
                </Text>

                <Text style={styles.programDesc}>
                  Challenge personnalisé basé sur tes objectifs.
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#071B3A",
  },

  notFound: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#071B3A",
  },

  /* HERO */

  hero: {
    height: 330,
  },

  heroImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  heroGradient: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: "60%",
  },

  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 8,
    borderRadius: 20,
  },

  heroContent: {
    position: "absolute",
    bottom: 30,
    left: 20,
  },

  heroTitle: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "800",
  },

  heroSub: {
    color: "#ccc",
    marginTop: 5,
  },

  tagsRow: {
    flexDirection: "row",
    marginTop: 15,
    flexWrap: "wrap",
  },

  tag: {
    backgroundColor: "#6B7280",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },

  tagYellow: {
    backgroundColor: "#F59E0B",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
  },

  tagGreen: {
    backgroundColor: "#10B981",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  tagText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },

  /* PROGRAM LIST */

  listContainer: {
    padding: 20,
  },

  programCard: {
    backgroundColor: "#0E223F",
    borderRadius: 18,
    marginBottom: 16,
    flexDirection: "row",   // 🔥 rectangle layout
    overflow: "hidden",
  },

  programImage: {
    width: 120,   // 🔥 square image
    height: 120,
  },

  programContent: {
    flex: 1,
    padding: 14,
    justifyContent: "center",
  },

  programTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  programMeta: {
    color: "#9CA3AF",
    marginTop: 4,
    fontSize: 12,
  },

  programDesc: {
    color: "#D1D5DB",
    marginTop: 6,
    fontSize: 13,
  },
});
