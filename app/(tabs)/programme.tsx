import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Footer from "../../components/footer";
import Header from "../../components/header";

type CardType = {
  title: string;
  subtitle: string;
  image: string;
  tint: [string, string];
  icon: keyof typeof Ionicons.glyphMap;
  slug: string;
  premium?: boolean;
};

const cards: CardType[] = [
  {
    title: "Kit Tensyra",
    subtitle: "Élastiques 2x Gains · Premium",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    tint: ["rgba(255,165,0,0.35)", "transparent"],
    icon: "trophy-outline",
    slug: "kit-tensyra",
    premium: true,
  },
  {
    title: "Full Body & Cardio",
    subtitle: "Travail global & endurance",
    image:
      "https://images.unsplash.com/photo-1571019613576-2b22c76fd955",
    tint: ["rgba(186,85,255,0.35)", "transparent"],
    icon: "flame-outline",
    slug: "full-body-cardio",
  },
  {
    title: "Core & Abdominaux",
    subtitle: "Sangle abdominale & gainage",
    image:
      "https://images.unsplash.com/photo-1599058917765-a780eda07a3e",
    tint: ["rgba(59,130,246,0.35)", "transparent"],
    icon: "barbell-outline",
    slug: "core-abdominaux",
  },
  {
    title: "Bas du Corps & Fessiers",
    subtitle: "Jambes & développement fessiers",
    image:
      "https://images.unsplash.com/photo-1594737625785-c4c28c0bdb49",
    tint: ["rgba(168,85,247,0.35)", "transparent"],
    icon: "play-outline",
    slug: "bas-du-corps-fessiers",
  },
  {
    title: "Haut du Corps & Posture",
    subtitle: "Bras, épaules & dos",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    tint: ["rgba(34,197,94,0.35)", "transparent"],
    icon: "fitness-outline",
    slug: "haut-du-corps-posture",
  },
  {
    title: "Mobilité & Bien-être",
    subtitle: "Flexibilité & équilibre",
    image:
      "https://images.unsplash.com/photo-1552196563-55cd4e45efb3",
    tint: ["rgba(236,72,153,0.35)", "transparent"],
    icon: "heart-outline",
    slug: "mobilite-bien-etre",
  },
];

export default function Programme() {
  const router = useRouter();

  const handlePress = (card: CardType) => {
    // ✅ If premium → go to static premium page
    if (card.premium) {
      router.push("/programme/kit-tensyra");
    } 
    // ✅ Otherwise → go to dynamic page
    else {
      router.push(`/programme/${card.slug}`);
    }
  };

  return (
    <LinearGradient
      colors={["#071B3A", "#050F24"]}
      style={styles.container}
    >
      <Header />

      <View style={styles.titleContainer}>
        <Text style={styles.title}>Défis Fitness</Text>
        <Text style={styles.subtitle}>
          ✨ Choisissez votre parcours ✨
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {cards.map((card, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={0.9}
            style={styles.card}
            onPress={() => handlePress(card)}
          >
            <Image source={{ uri: card.image }} style={styles.image} />

            <LinearGradient
              colors={card.tint}
              style={styles.topTint}
            />

            <LinearGradient
              colors={["transparent", "rgba(0,0,0,0.85)"]}
              style={styles.bottomFade}
            />

            <View style={styles.iconBubble}>
              <Ionicons
                name={card.icon}
                size={18}
                color="#fff"
              />
            </View>

            {card.premium && (
              <View style={styles.badges}>
                <View style={styles.premiumBadge}>
                  <Text style={styles.premiumText}>
                    👑 PREMIUM
                  </Text>
                </View>
                <View style={styles.gainBadge}>
                  <Text style={styles.gainText}>
                    ⚡ 2x GAINS
                  </Text>
                </View>
              </View>
            )}

            <View style={styles.content}>
              <Text style={styles.cardTitle}>
                {card.title}
              </Text>
              <Text style={styles.cardSub}>
                {card.subtitle}
              </Text>

              <View
                style={
                  card.premium
                    ? styles.orangeBtn
                    : styles.lightBtn
                }
              >
                <Text
                  style={
                    card.premium
                      ? styles.btnText
                      : styles.darkText
                  }
                >
                  {card.premium
                    ? "Découvrir le Kit"
                    : "Voir les programmes"}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Footer />
    </LinearGradient>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1 },

  scrollContent: {
    paddingLeft: 32,
    paddingBottom: 120,
  },

  titleContainer: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 32,
  },

  title: {
    color: "#D946EF",
    fontSize: 30,
    fontWeight: "800",
  },

  subtitle: {
    color: "#A3A3A3",
    marginTop: 6,
  },

  card: {
    width: 340,
    height: 480,
    borderRadius: 28,
    overflow: "hidden",
    marginRight: 24,
  },

  image: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },

  topTint: {
    position: "absolute",
    top: 0,
    width: "100%",
    height: "35%",
  },

  bottomFade: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: "65%",
  },

  iconBubble: {
    position: "absolute",
    top: 22,
    right: 22,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },

  badges: {
    position: "absolute",
    top: 22,
    left: 22,
  },

  premiumBadge: {
    backgroundColor: "#FF7A00",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 18,
    marginBottom: 8,
  },

  premiumText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },

  gainBadge: {
    backgroundColor: "#16A34A",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 18,
  },

  gainText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },

  content: {
    position: "absolute",
    bottom: 28,
    left: 22,
    right: 22,
  },

  cardTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "800",
  },

  cardSub: {
    color: "#E5E5E5",
    marginTop: 6,
    marginBottom: 18,
  },

  orangeBtn: {
    backgroundColor: "#FF7A00",
    paddingVertical: 14,
    borderRadius: 32,
    alignItems: "center",
  },

  lightBtn: {
    backgroundColor: "#E5E7EB",
    paddingVertical: 14,
    borderRadius: 32,
    alignItems: "center",
  },

  btnText: {
    color: "#fff",
    fontWeight: "700",
  },

  darkText: {
    color: "#000",
    fontWeight: "700",
  },
});
