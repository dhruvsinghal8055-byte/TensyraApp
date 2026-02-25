import { Stack, useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';

import {
  Animated,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text, TouchableOpacity, View
} from 'react-native';

import Footer from '../../components/footer';
import Header from '../../components/header';

export default function HomeScreen() {
   const router = useRouter(); 
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 0.6,
      duration: 900,
      useNativeDriver: false,
    }).start();
  }, []);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* ✅ Global Header */}
      <Header />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* GREETING */}
        <View style={styles.greetingCard}>
  <Text style={styles.greetingText}>
    👋 Bonjour, Utilisateur
  </Text>

</View>


        {/* QUOTE */}
        <View style={styles.quoteCard}>
          <Text style={styles.quoteText}>
            “Votre corps peut tout endurer. C'est votre esprit que vous devez convaincre.”
          </Text>
        </View>

        {/* STATS */}
        <View style={styles.statsRow}>
          <Stat label="Calories" value="0" color="#22d3ee" />
          <Stat label="Défis" value="0" color="#a855f7" />
          <Stat label="Objectif" value="Maintien" color="#3b82f6" />
        </View>

        {/* ACTIONS */}
        <Text style={styles.sectionTitle}>Actions Rapides</Text>
        <View style={styles.actionsRow}>
          <Action title="Recettes" sub="Idées de repas" color="#22c55e" route="/nutrition" image="https://images.unsplash.com/photo-1490645935967-10de6ba17061"/>
          <Action title="Programmes" sub="Démarrer un défi" color="#9333ea" route="/programme" image="https://images.unsplash.com/photo-1599058917212-d750089bc07e" />
          <Action title="Progrès" sub="Voir mes statistiques" color="#38bdf8" route="/progress" image="https://images.unsplash.com/photo-1551288049-bebda4e38f71"/>
          <Action title="FAQ" sub="Questions fréquentes" color="#f59e0b" route="/faq" image="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d"/>
        </View>

        {/* WORKOUT */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => router.push("/programme")}
          style={styles.challengeWrapper}
        >
          <ImageBackground
            source={{
              uri: "https://images.unsplash.com/photo-1599058917212-d750089bc07e"
            }}
            style={styles.challengeImage}
            imageStyle={{ borderRadius: 26 }}
          >
            <View style={styles.challengeOverlay} />

            <View style={styles.challengeContent}>
              <View style={styles.challengeHeader}>
                <Text style={styles.challengeTitle}>
                  Programme undefined - 30 Jours
                </Text>

                <View style={styles.recoBadge}>
                  <Text style={styles.recoText}>Recommandé</Text>
                </View>
              </View>

              <Text style={styles.challengeDesc}>
                Challenge personnalisé créé spécialement pour toi.
                5 séances par semaine pour des résultats optimaux !
              </Text>

              <View style={styles.challengeButton}>
                <Text style={styles.challengeBtnText}>
                  Commencer le défi →
                </Text>
              </View>
            </View>
          </ImageBackground>
          </TouchableOpacity>

        {/* NUTRITION */}
        <View style={styles.nutritionCard}>
          <View style={styles.infoLeft}>
            <View style={styles.infoIcon}>
              <Text>🔥</Text>
            </View>
            <View>
              <Text style={styles.infoTitle}>Nutrition du Jour</Text>
              <Text style={styles.infoSub}>
                1200 / 2000 kcal
              </Text>
            </View>
          </View>

          <View style={styles.progressTrack}>
            <Animated.View
              style={[
                styles.progressFill,
                { width: progressWidth },
              ]}
            />
          </View>
        </View>

      
        {/* PAS DU JOUR */}
        <View style={styles.stepsCard}>
          <View style={styles.stepsHeader}>
            <View style={styles.stepsTitleRow}>
              <View style={styles.stepsIcon}>
                <Text style={{ color: "#38bdf8" }}>👣</Text>
              </View>
              <View>
                <Text style={styles.stepsTitle}>Pas du jour</Text>
                <Text style={styles.stepsSub}>Application Santé</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.syncBtn}>
              <Text style={styles.syncText}>Sync</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.stepsBody}>
            <View style={styles.stepsCircle}>
              <Text style={styles.stepsCount}>0</Text>
              <Text style={styles.stepsTotal}>/ 10,000</Text>
            </View>

            <View style={styles.stepsStats}>
              <Text style={styles.stepsPercent}>0%</Text>
              <Text style={styles.stepsStat}>0 kcal</Text>
              <Text style={styles.stepsStatBlue}>0.0 km</Text>
            </View>
          </View>
        </View>


       
        {/* HYDRATION */}
        <View style={styles.hydrationCard}>
          <Text style={styles.hydrationTitle}>Hydratation du Jour</Text>

          <View style={styles.glassRow}>
            {Array.from({ length: 8 }).map((_, i) => (
              <Text key={i} style={styles.glass}>🥛</Text>
            ))}
          </View>

          <Text style={styles.hydrationCount}>0 / 8 verres</Text>

          <View style={styles.hydrationButtons}>
            <TouchableOpacity style={styles.circleBtn}>
              <Text style={{ color: "#fff" }}>−</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.circleBtn}>
              <Text style={{ color: "#fff" }}>+</Text>
            </TouchableOpacity>
          </View>
        </View>


        <View style={{ height: 120 }} />
      </ScrollView>

      {/* ✅ Global Footer */}
      <Footer />
    </View>
  );
}

const Stat = ({ label, value, color }: any) => (
  <View style={[styles.statCard, { borderColor: color }]}>
    <Text style={styles.statLabel}>{label}</Text>
    <Text style={styles.statValue}>{value}</Text>
  </View>
);

const Action = ({ title, sub, route, image }: any) => {
  const router = useRouter();   // ✅ ADD THIS

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => router.push(route)}
      style={styles.actionCard}
    >
      <ImageBackground
        source={{ uri: image }}
        style={styles.actionImage}
        imageStyle={{ borderRadius: 22 }}
      >
        <View style={styles.overlay} />
        <View style={styles.actionContent}>
          <Text style={styles.actionTitle}>{title}</Text>
          <Text style={styles.actionSub}>{sub}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};




const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#07101f',
  },

  container: {
    paddingTop: 28,
    paddingHorizontal: 28,
  },

  greetingCard: {
  padding: 34,
  borderRadius: 40,
  marginBottom: 26,
  backgroundColor: "#1e1b4b",
},

greetingText: {
  color: "#ffffff",
  fontSize: 26,
  fontWeight: "700",
},

premiumText: {
  marginTop: 6,
  color: "#facc15",
  fontSize: 14,
  fontWeight: "600",
},

quoteCard: {
  padding: 28,
  borderRadius: 30,
  backgroundColor: "#1f2937",
  marginBottom: 26,
  borderWidth: 3,
  borderColor: "rgba(255,255,255,0.05)",
},

quoteText: {
  color: "#e5e7eb",
  fontSize: 14,
  fontStyle: "italic",
},


  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },

  statCard: {
    width: '31%',
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
    backgroundColor: '#0b1a2d',
  },

  statLabel: {
    color: '#94a3b8',
    fontSize: 11,
  },

  statValue: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },

  sectionTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 18,
  },

  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionImage: {
  flex: 1,
  justifyContent: 'flex-end',
},

overlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: 'rgba(0,0,0,0.45)',
},

actionContent: {
  padding: 12,
},

actionTitle: {
  color: '#ffffff',
  fontSize: 14,
  fontWeight: '700',
},

actionSub: {
  color: '#e2e8f0',
  fontSize: 12,
},
  recoBadge: {
    marginLeft: 10,
    backgroundColor: '#facc15',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  recoText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1f2937',
  },
  challengeWrapper: {
  marginTop: 34,
  borderRadius: 26,
  overflow: "hidden",
},

challengeImage: {
  height: 260, // 👈 Exact big hero size
  justifyContent: "flex-end",
},

challengeOverlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: "rgba(0,0,0,0.55)",
},

challengeContent: {
  padding: 24,
},

challengeHeader: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 12,
},

challengeTitle: {
  color: "#ffffff",
  fontSize: 18,
  fontWeight: "700",
  flex: 1,
},

challengeDesc: {
  color: "#e2e8f0",
  fontSize: 13,
  marginBottom: 18,
},

challengeButton: {
  height: 52,
  borderRadius: 20,
  backgroundColor: "#7c3aed",
  alignItems: "center",
  justifyContent: "center",
},

  challengeBtnText: {
    color: '#ffffff',
    fontWeight: '700',
  },

  nutritionCard: {
    marginTop: 26,
    padding: 22,
    borderRadius: 26,
    backgroundColor: '#06363d',
  },

  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  infoTitle: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },

  infoSub: {
    color: '#94a3b8',
    fontSize: 12,
  },

  progressTrack: {
    height: 8,
    borderRadius: 8,
    backgroundColor: '#1e293b',
    overflow: 'hidden',
    marginTop: 14,
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#22d3ee',
  },

  /* ===== PAS DU JOUR ===== */

stepsCard: {
  marginTop: 28,
  borderRadius: 28,
  padding: 24,
  backgroundColor: "#081c33",
  borderWidth: 1,
  borderColor: "rgba(56,189,248,0.2)",
},

stepsHeader: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 22,
},

stepsTitleRow: {
  flexDirection: "row",
  alignItems: "center",
},

stepsIcon: {
  width: 46,
  height: 46,
  borderRadius: 23,
  backgroundColor: "rgba(56,189,248,0.1)",
  alignItems: "center",
  justifyContent: "center",
  marginRight: 14,
},

stepsTitle: {
  color: "#ffffff",
  fontSize: 16,
  fontWeight: "700",
},

stepsSub: {
  color: "#94a3b8",
  fontSize: 12,
},

stepsBody: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},

stepsCircle: {
  width: 90,
  height: 90,
  borderRadius: 45,
  borderWidth: 6,
  borderColor: "#1e3a5f",
  alignItems: "center",
  justifyContent: "center",
},

stepsCount: {
  color: "#ffffff",
  fontSize: 22,
  fontWeight: "700",
},

stepsTotal: {
  color: "#94a3b8",
  fontSize: 12,
},

stepsStats: {
  alignItems: "flex-end",
},

stepsPercent: {
  color: "#38bdf8",
  fontWeight: "600",
  marginBottom: 6,
},

stepsStat: {
  color: "#fb923c",
  marginBottom: 4,
},

stepsStatBlue: {
  color: "#22d3ee",
},

syncBtn: {
  backgroundColor: "#2563eb",
  paddingHorizontal: 18,
  paddingVertical: 8,
  borderRadius: 20,
},

syncText: {
  color: "#ffffff",
  fontSize: 12,
  fontWeight: "600",
},


/* ===== HYDRATION ===== */

hydrationCard: {
  marginTop: 28,
  borderRadius: 28,
  padding: 28,
  backgroundColor: "#041427",
  borderWidth: 1,
  borderColor: "rgba(0,255,255,0.15)",
  alignItems: "center",
},

hydrationTitle: {
  color: "#ffffff",
  fontSize: 16,
  fontWeight: "700",
},

glassRow: {
  flexDirection: "row",
  marginVertical: 20,
},

glass: {
  marginHorizontal: 6,
  opacity: 0.35,
  fontSize: 18,
},

hydrationCount: {
  color: "#ffffff",
  fontSize: 16,
  fontWeight: "600",
  marginBottom: 18,
},

hydrationButtons: {
  flexDirection: "row",
},

circleBtn: {
  width: 44,
  height: 44,
  borderRadius: 22,
  backgroundColor: "#1e293b",
  alignItems: "center",
  justifyContent: "center",
  marginHorizontal: 9,   // 👈 replaces gap
},

actionCard: {
  width: '23%',
  height: 130,
  borderRadius: 22,
  overflow: 'hidden',
},

});