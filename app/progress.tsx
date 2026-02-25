import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
    LayoutAnimation,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    UIManager,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental?.(true);
}

export default function ProgressScreen() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("7 derniers jours");
  const [expandWeight, setExpandWeight] = useState(false);

  const options = [
    "7 derniers jours",
    "30 derniers jours",
    "90 derniers jours",
  ];

  const toggleWeight = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandWeight(!expandWeight);
  };

  return (
    <LinearGradient
      colors={["#071326", "#0A1F3D", "#071326"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.container}>
          <View style={styles.wrapper}>

            {/* HEADER */}
            <View style={styles.header}>
              <Text style={styles.logo}>TENSYRA</Text>
              <View style={styles.profileCircle} />
            </View>

            {/* TITLE */}
            <Text style={styles.title}>Progrès</Text>
            <Text style={styles.subtitle}>
              Suivez votre évolution au fil du temps
            </Text>

            {/* DROPDOWN */}
            <View style={styles.dropdownWrapper}>
              <TouchableOpacity
                style={styles.dropdown}
                onPress={() => setOpen(!open)}
              >
                <Text style={styles.dropdownText}>{selected}</Text>
                <Ionicons
                  name={open ? "chevron-up" : "chevron-down"}
                  size={20}
                  color="#9FB3C8"
                />
              </TouchableOpacity>

              {open && (
                <View style={styles.dropdownMenu}>
                  {options.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.dropdownItem}
                      onPress={() => {
                        setSelected(item);
                        setOpen(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{item}</Text>
                      {selected === item && (
                        <Ionicons name="checkmark" size={18} color="white" />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            {/* SMALL STATS CARDS */}
            <View style={styles.row}>
              <View style={[styles.statCard, styles.orangeBorder]}>
                <View style={[styles.iconBox, { backgroundColor: "#FF6A3D" }]}>
                  <Ionicons name="flame" size={18} color="white" />
                </View>
                <Text style={styles.statLabel}>Moy. Calories</Text>
                <Text style={styles.statValue}>0</Text>
              </View>

              <View style={[styles.statCard, styles.greenBorder]}>
                <View style={[styles.iconBox, { backgroundColor: "#1DD1A1" }]}>
                  <Ionicons name="ribbon" size={18} color="white" />
                </View>
                <Text style={styles.statLabel}>Score Santé</Text>
                <Text style={styles.statValue}>0/10</Text>
              </View>
            </View>

            {/* WEIGHT CARD */}
            <View style={styles.largeCard}>
              <View style={styles.largeCardHeader}>
                <View style={styles.leftHeader}>
                  <View style={styles.weightIconBox}>
                    <Ionicons name="scale" size={18} color="#6BA8FF" />
                  </View>
                  <View>
                    <Text style={styles.largeTitle}>Suivi du Poids</Text>
                    <Text style={styles.largeSubtitle}>0 kg / 0 kg</Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.addButton}
                  onPress={toggleWeight}
                >
                  <Ionicons
                    name={expandWeight ? "close" : "add"}
                    size={20}
                    color="white"
                  />
                </TouchableOpacity>
              </View>

              {!expandWeight ? (
                <View style={styles.largeContent}>
                  <Ionicons
                    name="scale-outline"
                    size={50}
                    color="#3B4E6B"
                  />
                  <Text style={styles.emptyText}>
                    Aucune donnée de poids enregistrée
                  </Text>
                  <Text style={styles.emptySubText}>
                    Ajoutez votre premier poids pour commencer
                  </Text>
                </View>
              ) : (
                <View style={styles.formSection}>
                  <View style={styles.inputRow}>
                    <View style={styles.inputBox}>
                      <Text style={styles.inputLabel}>Poids (kg)</Text>
                      <View style={styles.inputField}>
                        <Text style={{ color: "#9FB3C8" }}>70.5</Text>
                      </View>
                    </View>

                    <View style={styles.inputBox}>
                      <Text style={styles.inputLabel}>Date</Text>
                      <View style={styles.inputField}>
                        <Text style={{ color: "#9FB3C8" }}>
                          11/02/2026
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View style={styles.buttonRow}>
                    <TouchableOpacity style={styles.saveButton}>
                      <Text style={{ color: "white", fontWeight: "600" }}>
                        Enregistrer
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.cancelButton}
                      onPress={toggleWeight}
                    >
                      <Text style={{ color: "white" }}>Annuler</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )}
            </View>

            {/* CALORIE TREND */}
            <View style={[styles.largeCard, { marginTop: 28 }]}>
              <View style={styles.cardTitleRow}>
                <Ionicons name="flame-outline" size={18} color="#1DD1A1" />
                <Text style={styles.cardTitle}>Tendance Calorique</Text>
              </View>
              <View style={styles.chartPlaceholder} />
            </View>

            {/* MACROS */}
            <View style={[styles.largeCard, { marginTop: 28, borderColor: "#7C3AED" }]}>
              <Text style={styles.cardTitle}>Distribution des Macros</Text>
              <View style={styles.chartPlaceholder} />

              <View style={styles.legendRow}>
                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: "#3B82F6" }]} />
                  <Text style={[styles.legendText, { color: "#3B82F6" }]}>
                    Protéines
                  </Text>
                </View>

                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: "#10B981" }]} />
                  <Text style={[styles.legendText, { color: "#10B981" }]}>
                    Glucides
                  </Text>
                </View>

                <View style={styles.legendItem}>
                  <View style={[styles.legendDot, { backgroundColor: "#A855F7" }]} />
                  <Text style={[styles.legendText, { color: "#A855F7" }]}>
                    Lipides
                  </Text>
                </View>
              </View>
            </View>
            {/* SCORE EVOLUTION */}
            <View style={[styles.largeCard, { marginTop: 28, borderColor: "#1DD1A1" }]}>
            <View style={styles.cardTitleRow}>
                <Ionicons name="pulse-outline" size={18} color="#1DD1A1" />
                <Text style={styles.cardTitle}>Évolution du Score Santé</Text>
            </View>

            <View style={styles.scoreContainer}>
                <View style={styles.yAxis}>
                <Text style={styles.axisText}>10</Text>
                <Text style={styles.axisText}>6</Text>
                <Text style={styles.axisText}>3</Text>
                <Text style={styles.axisText}>0</Text>
                </View>

                <View style={styles.scoreChartArea}>
                <View style={styles.dashedLine} />
                <View style={styles.dashedLine} />
                <View style={styles.dashedLine} />
                <View style={styles.dashedLine} />
                </View>
            </View>
            </View>


          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 20,
    paddingBottom: 80,
  },

  wrapper: {
    width: "100%",
    maxWidth: 430,
    alignSelf: "center",
    paddingHorizontal: 20,
  },

  header: {
    alignItems: "center",
    marginBottom: 40,
  },

  logo: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
    letterSpacing: 3,
  },

  profileCircle: {
    position: "absolute",
    right: 0,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#1A2B48",
  },

  title: {
    color: "white",
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
  },

  subtitle: {
    color: "#9FB3C8",
    fontSize: 15,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 35,
  },

  dropdownWrapper: {
    alignItems: "center",
    marginBottom: 60,
    zIndex: 100,
  },

  dropdown: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: 300,
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: 45,
    backgroundColor: "#0E1F3B",
    borderWidth: 1,
    borderColor: "#1F3B63",
  },

  dropdownText: {
    color: "white",
    fontSize: 15,
  },

  dropdownMenu: {
    position: "absolute",
    top: 72,
    width: 300,
    backgroundColor: "#0B1B33",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#1F3B63",
    paddingVertical: 6,
  },

  dropdownItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 20,
  },

  dropdownItemText: {
    color: "white",
    fontSize: 15,
  },

  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginBottom: 50,
  },

  statCard: {
    width: 160,
    height: 160,
    backgroundColor: "#0B1B33",
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },

  orangeBorder: { borderColor: "#FF6A3D" },
  greenBorder: { borderColor: "#1DD1A1" },

  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  statLabel: { color: "#9FB3C8", fontSize: 14 },

  statValue: {
    color: "white",
    fontSize: 24,
    fontWeight: "700",
    marginTop: 8,
  },

  largeCard: {
    backgroundColor: "#0B1B33",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#1F3B63",
    padding: 22,
    minHeight: 360,
  },

  largeCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  leftHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  weightIconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#162B4A",
    justifyContent: "center",
    alignItems: "center",
  },

  largeTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },

  largeSubtitle: {
    color: "#9FB3C8",
    fontSize: 14,
    marginTop: 4,
  },

  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#2F6BFF",
    justifyContent: "center",
    alignItems: "center",
  },

  largeContent: {
    marginTop: 40,
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },

  emptyText: {
    color: "#9FB3C8",
    marginTop: 15,
    fontSize: 14,
  },

  emptySubText: {
    color: "#6E86A6",
    marginTop: 6,
    fontSize: 13,
  },

  formSection: {
    marginTop: 25,
  },

  inputRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 14,
  },

  inputBox: {
    flex: 1,
  },

  inputLabel: {
    color: "white",
    fontSize: 13,
    marginBottom: 6,
  },

  inputField: {
    backgroundColor: "#162B4A",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#2A4568",
  },

  buttonRow: {
    flexDirection: "row",
    marginTop: 18,
    gap: 12,
  },

  saveButton: {
    flex: 1,
    backgroundColor: "#2F6BFF",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  cancelButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#2A4568",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },

  cardTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 18,
  },

  cardTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 18,
  },

  chartPlaceholder: {
    height: 160,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#2A4568",
  },

  legendRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 18,
    gap: 18,
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  legendText: {
    fontSize: 14,
    fontWeight: "500",
  },

  scoreContainer: {
  flexDirection: "row",
  height: 170,
},

yAxis: {
  width: 30,
  justifyContent: "space-between",
},

axisText: {
  color: "#9FB3C8",
  fontSize: 12,
},

scoreChartArea: {
  flex: 1,
  justifyContent: "space-between",
  borderLeftWidth: 1,
  borderColor: "#2A4568",
},

dashedLine: {
  borderTopWidth: 1,
  borderColor: "#2A4568",
  borderStyle: "dashed",
},

});
