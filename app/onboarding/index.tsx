import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OnboardingScreen() {
  const totalSteps = 9;
  const [step, setStep] = useState(1);

  // STEP 1
  const [name, setName] = useState("");

  // STEP 2
  const [gender, setGender] = useState<"Homme" | "Femme" | null>(null);
  const [age, setAge] = useState("");

  // STEP 3
  const [height, setHeight] = useState("");
  const [currentWeight, setCurrentWeight] = useState("");
  const [targetWeight, setTargetWeight] = useState("");

  // STEP 4
  const [goal, setGoal] = useState<string | null>(null);
  const [zones, setZones] = useState<string[]>([]);

  // STEP 5
  const [activityLevel, setActivityLevel] = useState<string | null>(null);
  const [sessionsPerWeek, setSessionsPerWeek] = useState<number | null>(null);

  const progress = (step / totalSteps) * 100;

  const nextStep = () => {
    if (step < totalSteps) {
      setStep((prev) => prev + 1);
    } else {
      router.replace("/(tabs)");
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    } else {
      router.replace("/(auth)/register");
    }
  };

  // STEP 6
const [blockers, setBlockers] = useState<string[]>([]);
const [boringSessions, setBoringSessions] = useState<boolean | null>(null);

const toggleBlocker = (item: string) => {
  if (blockers.includes(item)) {
    setBlockers(blockers.filter((b) => b !== item));
  } else {
    setBlockers([...blockers, item]);
  }
};

const isStep6Valid =
  blockers.length > 0 && boringSessions !== null;

  // STEP 7
const [pastAttempts, setPastAttempts] = useState<string[]>([]);

const togglePastAttempt = (item: string) => {
  if (pastAttempts.includes(item)) {
    setPastAttempts(pastAttempts.filter((a) => a !== item));
  } else {
    setPastAttempts([...pastAttempts, item]);
  }
};

const isStep7Valid = pastAttempts.length > 0;


// STEP 8
const [showDiscoveryOptions, setShowDiscoveryOptions] = useState(false);
const [discoverySource, setDiscoverySource] = useState<string | null>(null);

const isStep8Valid = discoverySource !== null;

// STEP 9
const [preferredTime, setPreferredTime] = useState<string | null>(null);

const isStep9Valid = preferredTime !== null;



  // ================= VALIDATIONS =================

  const isStep1Valid = name.trim() !== "";
  const isStep2Valid = gender !== null && age.trim() !== "";

  const heightNum = Number(height);
  const currentWeightNum = Number(currentWeight);
  const targetWeightNum = Number(targetWeight);

  const heightValid = heightNum >= 100 && heightNum <= 250;
  const currentWeightValid =
    currentWeightNum >= 30 && currentWeightNum <= 300;
  const targetWeightValid =
    targetWeightNum >= 30 && targetWeightNum <= 300;

  const isStep3Valid =
    heightValid && currentWeightValid && targetWeightValid;

  const isStep4Valid = goal !== null;

  const isStep5Valid =
    activityLevel !== null && sessionsPerWeek !== null;

  const toggleZone = (zone: string) => {
    if (zones.includes(zone)) {
      setZones(zones.filter((z) => z !== zone));
    } else {
      setZones([...zones, zone]);
    }
  };

  return (
    <LinearGradient
      colors={["#071326", "#0A1F3D", "#2A0E4F"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>
          {/* HEADER */}
          <View style={styles.topRow}>
            <TouchableOpacity onPress={prevStep}>
              <Ionicons name="arrow-back" size={22} color="white" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Personnalisation</Text>
            <Text style={styles.percentText}>
              {Math.round(progress)}%
            </Text>
          </View>

          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${progress}%` }]}
            />
          </View>

          {/* ================= STEP 1 ================= */}
          {step === 1 && (
            <>
              <Text style={styles.stepTitle}>Faisons connaissance !</Text>
              <View style={styles.card}>
                <Text style={styles.label}>Comment t'appelles-tu ?</Text>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Dhruv"
                  placeholderTextColor="#6E86A6"
                  style={styles.input}
                />
              </View>
              <NextButton valid={isStep1Valid} onPress={nextStep} />
            </>
          )}

          {/* ================= STEP 2 ================= */}
          {step === 2 && (
            <>
              <Text style={styles.stepTitle}>Parle-nous de toi</Text>
              <View style={styles.card}>
                <Text style={styles.label}>Genre</Text>
                <View style={styles.genderRow}>
                  {["Homme", "Femme"].map((g) => (
                    <TouchableOpacity
                      key={g}
                      style={[
                        styles.genderButton,
                        gender === g && styles.genderSelected,
                      ]}
                      onPress={() => setGender(g as any)}
                    >
                      <Text style={styles.genderText}>
                        {g === "Homme" ? "👨 Homme" : "👩 Femme"}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <Text style={[styles.label, { marginTop: 20 }]}>
                  Âge
                </Text>
                <TextInput
                  value={age}
                  onChangeText={setAge}
                  keyboardType="numeric"
                  style={styles.input}
                />
              </View>
              <NextButton valid={isStep2Valid} onPress={nextStep} />
            </>
          )}

          {/* ================= STEP 3 ================= */}
          {step === 3 && (
            <>
              <Text style={styles.stepTitle}>Tes mensurations</Text>
              <View style={styles.card}>
                <InputField label="Taille (cm)" value={height} setValue={setHeight} error={!heightValid && height !== "" ? "La taille doit être entre 100 et 250 cm" : ""} />
                <InputField label="Poids actuel (kg)" value={currentWeight} setValue={setCurrentWeight} error={!currentWeightValid && currentWeight !== "" ? "Le poids doit être entre 30 et 300 kg" : ""} />
                <InputField label="Poids cible (kg)" value={targetWeight} setValue={setTargetWeight} error={!targetWeightValid && targetWeight !== "" ? "Le poids cible doit être entre 30 et 300 kg" : ""} />
              </View>
              <NextButton valid={isStep3Valid} onPress={nextStep} />
            </>
          )}

          {/* ================= STEP 4 ================= */}
{step === 4 && (
  <>
    <Text style={styles.stepTitle}>Tes objectifs</Text>

    <Text style={styles.subText}>
      Définissons ensemble ton programme personnalisé.
    </Text>

    <View style={styles.card}>
      {/* Objectif principal */}
      <Text style={styles.sectionTitle}>
        Objectif principal
      </Text>

      <View style={styles.grid2}>
        {[
          { label: "Perte de Poids", emoji: "🔥" },
          { label: "Prise de Masse", emoji: "💪" },
          { label: "Tonification", emoji: "⚡" },
          { label: "Maintien", emoji: "❤️" },
        ].map((item) => {
          const selected = goal === item.label;

          if (selected) {
            return (
              <LinearGradient
                key={item.label}
                colors={["#FF6A00", "#FF3C5F"]}
                style={styles.goalGradient}
              >
                <TouchableOpacity
                  style={styles.goalInner}
                  onPress={() => setGoal(item.label)}
                >
                  <Text style={styles.goalText}>
                    {item.emoji} {item.label}
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            );
          }

          return (
            <TouchableOpacity
              key={item.label}
              style={styles.goalButton}
              onPress={() => setGoal(item.label)}
            >
              <Text style={styles.goalText}>
                {item.emoji} {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Zones */}
      <Text style={[styles.sectionTitle, { marginTop: 30 }]}>
        Zones à cibler
      </Text>

      <Text style={styles.zoneSubText}>
        Sélectionne les zones à travailler
      </Text>

      <View style={styles.grid3}>
        {[
          "Tout le corps",
          "Pectoraux",
          "Dos",
          "Biceps",
          "Triceps",
          "Jambes",
          "Fessiers",
          "Abdominaux",
          "Épaules",
        ].map((zone) => (
          <TouchableOpacity
            key={zone}
            style={[
              styles.zoneButton,
              zones.includes(zone) && styles.zoneSelected,
            ]}
            onPress={() => toggleZone(zone)}
          >
            <Text style={styles.zoneText}>{zone}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>

    <NextButton valid={isStep4Valid} onPress={nextStep} />
  </>
)}


          {/* ================= STEP 5 ================= */}
          {step === 5 && (
            <>
              <Text style={styles.stepTitle}>
                Niveau d'activité physique
              </Text>

              <View style={styles.card}>
                {[
                  "Sédentaire",
                  "Légèrement Actif",
                  "Modérément Actif",
                  "Très Actif",
                  "Extrêmement Actif",
                ].map((level) => (
                  <TouchableOpacity
                    key={level}
                    style={[
                      styles.activityButton,
                      activityLevel === level &&
                        styles.activitySelected,
                    ]}
                    onPress={() => setActivityLevel(level)}
                  >
                    <Text style={styles.activityText}>
                      {level}
                    </Text>
                  </TouchableOpacity>
                ))}

                <Text style={[styles.label, { marginTop: 20 }]}>
                  Séances par semaine
                </Text>

                <View style={styles.sessionsRow}>
                  {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <TouchableOpacity
                      key={n}
                      style={[
                        styles.sessionButton,
                        sessionsPerWeek === n &&
                          styles.sessionSelected,
                      ]}
                      onPress={() => setSessionsPerWeek(n)}
                    >
                      <Text style={styles.sessionText}>{n}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <NextButton valid={isStep5Valid} onPress={nextStep} />
            </>
          )}
          {/* ================= STEP 6 ================= */}
{step === 6 && (
  <>
    <Text style={styles.stepTitle}>Ton parcours</Text>

    <Text style={styles.subText}>
      Comprenons mieux ton expérience.
    </Text>

    <View style={styles.card}>
      <Text style={styles.label}>
        Qu'est-ce qui t'a freiné par le passé ?
      </Text>

      {[
        "Manque de temps",
        "Manque de motivation",
        "Programmes trop complexes",
        "Trop coûteux",
        "Manque de résultats",
        "Blessures ou douleurs",
      ].map((item) => (
        <TouchableOpacity
          key={item}
          style={[
            styles.checkboxRow,
            blockers.includes(item) &&
              styles.checkboxSelected,
          ]}
          onPress={() => toggleBlocker(item)}
        >
          <View
            style={[
              styles.checkbox,
              blockers.includes(item) &&
                styles.checkboxActive,
            ]}
          />
          <Text style={styles.checkboxText}>
            {item}
          </Text>
        </TouchableOpacity>
      ))}

      <Text
        style={[styles.label, { marginTop: 25 }]}
      >
        Les séances répétitives t'ennuient ?
      </Text>

      <View style={styles.yesNoRow}>
        <TouchableOpacity
          style={[
            styles.yesNoButton,
            boringSessions === true &&
              styles.yesNoSelected,
          ]}
          onPress={() => setBoringSessions(true)}
        >
          <Text style={styles.yesNoText}>Oui</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.yesNoButton,
            boringSessions === false &&
              styles.yesNoSelected,
          ]}
          onPress={() => setBoringSessions(false)}
        >
          <Text style={styles.yesNoText}>Non</Text>
        </TouchableOpacity>
      </View>
    </View>

    <NextButton
      valid={isStep6Valid}
      onPress={nextStep}
    />
  </>
)}
{/* ================= STEP 7 ================= */}
{step === 7 && (
  <>
    <Text style={styles.stepTitle}>
      Tes tentatives passées
    </Text>

    <Text style={styles.subText}>
      As-tu déjà essayé ces méthodes ?
    </Text>

    <View style={styles.card}>
      {[
        { label: "Salle de sport", emoji: "🏋️" },
        { label: "Coach personnel", emoji: "🧑‍🏫" },
        { label: "Vidéos YouTube", emoji: "📺" },
        { label: "Autres applications", emoji: "📱" },
        { label: "Régimes alimentaires", emoji: "🥗" },
        { label: "Jamais essayé", emoji: "🆕" },
      ].map((item) => (
        <TouchableOpacity
          key={item.label}
          style={[
            styles.checkboxRow,
            pastAttempts.includes(item.label) &&
              styles.checkboxSelected,
          ]}
          onPress={() =>
            togglePastAttempt(item.label)
          }
        >
          <View
            style={[
              styles.checkbox,
              pastAttempts.includes(item.label) &&
                styles.checkboxActive,
            ]}
          />
          <Text style={styles.checkboxText}>
            {item.emoji} {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>

    <NextButton
      valid={isStep7Valid}
      onPress={nextStep}
    />
  </>
)}

{/* ================= STEP 8 ================= */}
{step === 8 && (
  <>
    <Text style={styles.stepTitle}>
      Comment nous as-tu découvert ?
    </Text>

    <Text style={styles.subText}>
      Clique sur le cadeau pour découvrir les options
    </Text>

    {/* GIFT */}
    {!showDiscoveryOptions && (
      <TouchableOpacity
        style={styles.giftContainer}
        onPress={() => setShowDiscoveryOptions(true)}
      >
        <Text style={styles.giftEmoji}>🎁</Text>
      </TouchableOpacity>
    )}

    {/* OPTIONS GRID */}
    {showDiscoveryOptions && (
      <View style={styles.discoveryGrid}>
        {[
          {
            label: "YouTube",
            colors: ["#FF0000", "#CC0000"] as const,
            emoji: "▶️",
          },
          {
            label: "X (Twitter)",
            colors: ["#000000", "#111111"] as const,
            emoji: "✖️",
          },
          {
            label: "Instagram",
            colors: ["#F58529", "#DD2A7B"] as const,
            emoji: "📸",
          },
          {
            label: "TikTok",
            colors: ["#25F4EE", "#FE2C55"] as const,
            emoji: "🎵",
          },
          {
            label: "Ami(e)",
            colors: ["#2563EB", "#1D4ED8"] as const,
            emoji: "👥",
          },
          {
            label: "Autre",
            colors: ["#4B5563", "#374151"] as const,
            emoji: "💬",
          },
        ].map((item) => {
          const selected = discoverySource === item.label;

          return (
            <LinearGradient
              key={item.label}
              colors={item.colors}
              style={[
                styles.discoveryCard,
                selected && styles.discoverySelectedBorder,
              ]}
            >
              <TouchableOpacity
                style={styles.discoveryInner}
                onPress={() => setDiscoverySource(item.label)}
              >
                <Text style={styles.discoveryEmoji}>
                  {item.emoji}
                </Text>
                <Text style={styles.discoveryLabel}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          );
        })}
      </View>
    )}

    <NextButton valid={isStep8Valid} onPress={nextStep} />
  </>
)}
{/* ================= STEP 9 ================= */}
{step === 9 && (
  <>
    <Text style={styles.partyEmoji}>🎉</Text>

    <Text style={styles.stepTitle}>
      Dernière question !
    </Text>

    <Text style={styles.subText}>
      Quel est ton moment préféré pour t'entraîner ?
    </Text>

    <View style={styles.card}>
      {[
        { label: "Le matin (5h–10h)", emoji: "🌅" },
        { label: "Le midi (11h–14h)", emoji: "☀️" },
        { label: "L'après-midi (14h–18h)", emoji: "🌤️" },
        { label: "Le soir (18h–22h)", emoji: "🌙" },
        { label: "Flexible / Variable", emoji: "⏰" },
      ].map((item) => {
        const selected = preferredTime === item.label;

        return (
          <TouchableOpacity
            key={item.label}
            style={[
              styles.timeOption,
              selected && styles.timeSelected,
            ]}
            onPress={() => setPreferredTime(item.label)}
          >
            <Text style={styles.timeText}>
              {item.emoji} {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>

    <TouchableOpacity
      disabled={!isStep9Valid}
      onPress={nextStep}
    >
      <LinearGradient
        colors={
          isStep9Valid
            ? ["#8B5CF6", "#EC4899", "#6366F1"]
            : ["#3B3B4F", "#3B3B4F"]
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.button}
      >
        <Text style={styles.buttonText}>
          Découvrir l'app ✨
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  </>
)}



        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

/* ================= REUSABLE COMPONENTS ================= */

const NextButton = ({ valid, onPress }: any) => (
  <TouchableOpacity disabled={!valid} onPress={onPress}>
    <LinearGradient
      colors={
        valid
          ? ["#8B5CF6", "#EC4899", "#6366F1"]
          : ["#3B3B4F", "#3B3B4F"]
      }
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.button}
    >
      <Text style={styles.buttonText}>Suivant →</Text>
    </LinearGradient>
  </TouchableOpacity>
);

const InputField = ({ label, value, setValue, error }: any) => (
  <>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      value={value}
      onChangeText={setValue}
      keyboardType="numeric"
      style={styles.input}
    />
    {error !== "" && <Text style={styles.errorText}>{error}</Text>}
  </>
);

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 60 },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  headerTitle: { color: "white", fontWeight: "600" },
  percentText: { color: "#9FB3C8" },

  progressBar: {
    height: 6,
    backgroundColor: "#1F3B63",
    borderRadius: 10,
    marginBottom: 30,
  },

  progressFill: {
    height: 6,
    backgroundColor: "#EC4899",
    borderRadius: 10,
  },

  stepTitle: {
    color: "white",
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
  },

  subText: {
    color: "#9FB3C8",
    textAlign: "center",
    marginBottom: 30,
  },

  card: {
    backgroundColor: "rgba(15, 35, 65, 0.9)",
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
    marginBottom: 40,
  },

  label: { color: "#9FB3C8", marginBottom: 10 },

  /* STEP 2 */
  genderRow: { flexDirection: "row", gap: 12 },

  genderButton: {
    flex: 1,
    padding: 18,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#2A4568",
    backgroundColor: "#162B4A",
    alignItems: "center",
  },

  genderSelected: {
    backgroundColor: "#4C1D95",
    borderColor: "#A855F7",
  },

  genderText: { color: "white", fontWeight: "500" },

  input: {
    backgroundColor: "#0F233F",
    padding: 16,
    borderRadius: 16,
    color: "white",
    borderWidth: 1,
    borderColor: "#2A4568",
    marginBottom: 10,
  },

  errorText: {
    color: "#F87171",
    fontSize: 13,
    marginBottom: 10,
  },

  /* STEP 4 */
  sectionTitle: {
    color: "white",
    fontWeight: "600",
    marginBottom: 15,
  },

  grid2: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },

  goalButton: {
    width: "48%",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2A4568",
    backgroundColor: "#162B4A",
    alignItems: "center",
  },

  goalGradient: {
    width: "48%",
    borderRadius: 16,
  },

  goalInner: {
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
  },

  goalText: {
    color: "white",
    fontWeight: "500",
  },

  zoneSubText: {
    color: "#9FB3C8",
    marginBottom: 15,
  },

  grid3: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },

  zoneButton: {
    width: "31%",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#2A4568",
    backgroundColor: "#162B4A",
    alignItems: "center",
  },

  zoneSelected: {
    backgroundColor: "#4C1D95",
    borderColor: "#A855F7",
  },

  zoneText: {
    color: "white",
    fontSize: 13,
  },

  /* STEP 5 */
  activityButton: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2A4568",
    backgroundColor: "#162B4A",
    marginBottom: 12,
  },

  activitySelected: {
    backgroundColor: "#4C1D95",
    borderColor: "#A855F7",
  },

  activityText: { color: "white" },

  sessionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  sessionButton: {
    flex: 1,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#2A4568",
    backgroundColor: "#162B4A",
    alignItems: "center",
    marginHorizontal: 4,
  },

  sessionSelected: {
    backgroundColor: "#4C1D95",
    borderColor: "#A855F7",
  },

  sessionText: {
    color: "white",
    fontWeight: "600",
  },

  /* STEP 6 & 7 */
  checkboxRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#2A4568",
    backgroundColor: "#162B4A",
    marginBottom: 12,
  },

  checkboxSelected: {
    borderColor: "#A855F7",
    backgroundColor: "#4C1D95",
  },

  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#A855F7",
    marginRight: 12,
  },

  checkboxActive: {
    backgroundColor: "#A855F7",
  },

  checkboxText: {
    color: "white",
  },

  yesNoRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 10,
  },

  yesNoButton: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2A4568",
    backgroundColor: "#162B4A",
    alignItems: "center",
  },

  yesNoSelected: {
    backgroundColor: "#4C1D95",
    borderColor: "#A855F7",
  },

  yesNoText: {
    color: "white",
    fontWeight: "500",
  },

  /* STEP 8 */
  giftContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 40,
  },

  giftEmoji: {
    fontSize: 80,
  },

  discoveryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    marginBottom: 40,
  },

  discoveryCard: {
    width: "48%",
    borderRadius: 18,
  },

  discoveryInner: {
    paddingVertical: 30,
    alignItems: "center",
    justifyContent: "center",
  },

  discoveryEmoji: {
    fontSize: 26,
    marginBottom: 10,
  },

  discoveryLabel: {
    color: "white",
    fontWeight: "600",
  },

  discoverySelectedBorder: {
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },

  /* BUTTON */
  button: {
    padding: 18,
    borderRadius: 18,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 16,
  },
  partyEmoji: {
  fontSize: 40,
  textAlign: "center",
  marginBottom: 10,
},

timeOption: {
  padding: 18,
  borderRadius: 16,
  borderWidth: 1,
  borderColor: "#2A4568",
  backgroundColor: "#162B4A",
  marginBottom: 14,
},

timeSelected: {
  backgroundColor: "#4C1D95",
  borderColor: "#A855F7",
},

timeText: {
  color: "white",
  fontWeight: "500",
},

});


