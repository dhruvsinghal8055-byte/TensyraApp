import { Feather, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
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
import Header from "../components/header";

if (Platform.OS === "android") {
  UIManager.setLayoutAnimationEnabledExperimental &&
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setActiveIndex(activeIndex === index ? null : index);
  };

  // -------------------------
  // ALL FAQ DATA
  // -------------------------

  const sections = [
    {
      title: "Entraînement & Performances",
      icon: "fitness",
      data: [
        {
          question:
            "Comment l'IA crée-t-elle mon programme d'entraînement ?",
          answer:
            "L'IA analyse votre profil (niveau, objectifs, zones musculaires ciblées, équipement disponible) et génère un programme sur mesure. Elle ajuste progressivement l'intensité et le volume selon votre progression pour garantir des résultats optimaux.",
          color: "#ff6a3d",
          icon: "fitness",
        },
        {
          question:
            "Comment progresser en musculation sans stagner ?",
          answer:
            "La clé est la surcharge progressive : augmentez graduellement le poids, les répétitions ou réduisez les temps de repos. L'app suit automatiquement vos performances et vous suggère quand intensifier. Variez aussi les exercices toutes les 4-6 semaines.",
          color: "#2bb3ff",
          icon: "flash",
        },
        {
          question:
            "Combien de temps avant de voir des résultats ?",
          answer:
            "Avec un entraînement régulier (3-4x/semaine) et une nutrition adaptée : vous sentirez plus d'énergie dès 2 semaines, des changements visibles après 4-6 semaines, et des transformations significatives après 3 mois. La constance est la clé !",
          color: "#ffb300",
          icon: "trophy",
        },
        {
          question:
            "Faut-il faire du cardio en plus de la musculation ?",
          answer:
            "Cela dépend de votre objectif ! Pour la perte de poids : 2-3 séances cardio/semaine en complément. Pour la prise de masse : limitez à 1-2 séances légères. L'app intègre le cardio dans vos programmes selon vos besoins.",
          color: "#ff6a3d",
          icon: "walk",
        },
        {
          question:
            "Comment éviter les blessures pendant l'entraînement ?",
          answer:
            "Échauffez-vous 5-10 min avant chaque séance, respectez la technique montrée dans les vidéos, ne sautez pas les jours de repos, et écoutez votre corps. L'app propose des exercices adaptés à votre niveau pour minimiser les risques.",
          color: "#22c55e",
          icon: "shield-checkmark",
        },
      ],
    },
    {
      title: "Nutrition & Performance",
      icon: "leaf",
      data: [
        {
          question:
            "Pour la musculation : 1.6 à 2.2g de protéines par kg de poids corporel. Si vous pesez 70kg, visez 110-155g/jour. L'app calcule automatiquement vos besoins et vous aide à les atteindre avec le scanner de repas.",
          answer:
            "1,6 à 2,2g par kg selon votre objectif.",
          color: "#22c55e",
          icon: "leaf",
        },
        {
          question:
            "Que manger avant et après l'entraînement ?",
          answer:
            "Avant (1-2h) : glucides complexes + protéines légères (ex: flocons d'avoine + banane). Après (dans les 2h) : protéines + glucides pour la récupération (ex: poulet + riz, ou shake protéiné). L'app propose des recettes adaptées.",
          color: "#a855f7",
          icon: "flash",
        },
        {
          question:
            "Comment le scanner IA analyse-t-il mes repas ?",
          answer:
            "Prenez une photo de votre assiette, l'IA identifie les aliments, estime les portions et calcule calories + macros en secondes. Vous pouvez ajuster les quantités si nécessaire. Plus vous l'utilisez, plus les estimations sont précises.",
          color: "#ec4899",
          icon: "camera",
        },
        {
          question:
            "Dois-je compter mes calories tous les jours ?",
          answer:
            "Au début, oui, pour apprendre les portions et développer de bonnes habitudes. Après quelques semaines, vous aurez une meilleure intuition. Le scanner rend le suivi rapide et simple : 10 secondes par repas suffit !",
          color: "#f97316",
          icon: "star",
        },
        {
          question:
            "Comment gérer les écarts alimentaires ?",
          answer:
            "Un écart occasionnel ne ruine pas vos progrès ! L'important c'est la moyenne sur la semaine. Reprenez normalement au repas suivant, sans culpabilité. L'app vous montre votre moyenne hebdomadaire pour relativiser.",
          color: "#22c55e",
          icon: "leaf",
        },
      ],
    },
    {
      title: "Objectifs & Résultats",
      icon: "trophy",
      data: [
        {
          question:
            "Comment perdre du gras tout en gardant du muscle ?",
          answer:
            "Déficit calorique modéré (300-500 kcal), apport protéique élevé (2g/kg), musculation 3-4x/semaine pour maintenir la masse. L'app ajuste automatiquement vos macros et programmes pour cet objectif.",
          color: "#f97316",
          icon: "flash",
        },
        {
          question:
            "Oui, c'est la 'recomposition corporelle', surtout efficace pour les débutants ou après une longue pause. Maintenez les calories proches du maintien, augmentez les protéines et entraînez-vous régulièrement. Les résultats sont plus lents mais durables.",
          answer:
            "Oui, surtout si vous débutez.",
          color: "#ffb300",
          icon: "trophy",
        },
        {
          question:
            "Comment suivre mes progrès autrement que par le poids ?",
          answer:
            "PLe poids ne dit pas tout ! Suivez aussi : vos performances (poids soulevés, reps), vos photos mensuelles, vos mensurations, votre niveau d'énergie, et la qualité de votre sommeil. L'app track plusieurs de ces indicateurs.",
          color: "#ffb300",
          icon: "stats-chart",
        },
        {
          question:
            "Pourquoi mon poids stagne alors que je fais tout bien ?",
          answer:
            "Les plateaux sont normaux ! Causes possibles : rétention d'eau, gain de muscle égal à la perte de gras, métabolisme adaptatif. Solutions : refeed day, augmenter temporairement les calories, varier l'entraînement, vérifier le sommeil et le stress.",
          color: "#8b5cf6",
          icon: "help-circle",
        },
      ],
    },
    {
      title: "Coach IA & Fonctionnalités",
      icon: "chatbubble-ellipses",
      data: [
        {
          question:
            "Quelles questions puis-je poser au Coach IA ?",
          answer:
            "Tout sur le fitness et la nutrition ! Exemples : 'Combien de protéines dans 100g de poulet ?', 'Comment muscler mes fessiers ?', 'Propose-moi un repas rapide et riche en protéines', 'Pourquoi j'ai des courbatures ?'. Il connaît votre profil et personnalise ses réponses.",
          color: "#ec4899",
          icon: "chatbubble-ellipses",
        },
        {
          question:
            "Comment utiliser le créateur de programmes ?",
          answer:
            "Allez dans 'Mes Programmes' > 'Créer'. Sélectionnez votre objectif, niveau, équipement et jours disponibles. L'IA génère un programme complet avec exercices, séries, repos. Vous pouvez le personnaliser ensuite.",
          color: "#ff6a3d",
          icon: "fitness",
        },
        {
          question:
            "Comment fonctionne le suivi des séances ?",
          answer:
            "Lancez une séance, l'app vous guide exercice par exercice avec timer de repos intégré. Enregistrez vos poids et reps pour suivre votre progression. À la fin, notez votre ressenti pour optimiser les futures séances.",
          color: "#2bb3ff",
          icon: "flash",
        },
        {
          question:
            "Puis-je partager mes accomplissements ?",
          answer:
            "Oui ! Dans l'onglet Communauté, partagez vos réussites (défis complétés, séances, objectifs atteints) avec la communauté ou sur les réseaux sociaux. Vous pouvez aussi voir les progrès de vos amis fitness !",
          color: "#f97316",
          icon: "star",
        },
      ],
    },
    {
      title: "Récupération & Bien-être",
      icon: "shield-checkmark",
      data: [
        {
          question:
            "Combien de jours de repos par semaine ?",
          answer:
            "Minimum 1-2 jours de repos complet par semaine. Les muscles se construisent pendant le repos, pas pendant l'entraînement ! L'app programme automatiquement vos jours de récupération pour optimiser vos résultats.",
          color: "#38bdf8",
          icon: "shield-checkmark",
        },
        {
          question:
            "Le sommeil influence-t-il mes performances ?",
          answer:
            "Dormez 7-9h, hydratez-vous (2-3L/jour), consommez assez de protéines, étirez-vous après les séances, et gérez votre stress. Le tracker d'hydratation de l'app vous aide à rester sur la bonne voie.",
          color: "#38bdf8",
          icon: "moon",
        },
        {
          question:
            "Dois-je faire des étirements ?",
          answer:
            "Oui, des courbatures légères à modérées n'empêchent pas l'entraînement. Échauffez-vous bien, elles disparaîtront pendant la séance. En revanche, si la douleur est intense, accordez-vous un jour de repos ou travaillez un autre groupe musculaire.",
          color: "#38bdf8",
          icon: "body",
        },
      ],
    },
  ];

  let globalIndex = 0;

  return (
    <LinearGradient
      colors={["#050C1A", "#081C34", "#061427"]}
      style={styles.container}
    >
      {/* ✅ HEADER ADDED HERE */}
      <Header />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.wrapper}>
          {sections.map((section, sectionIndex) => (
            <View key={sectionIndex}>
              <View style={styles.sectionRow}>
                <View
                  style={[
                    styles.sectionIcon,
                    { backgroundColor: section.data[0].color },
                  ]}
                >
                  <Ionicons
                    name={section.icon as any}
                    size={16}
                    color="#fff"
                  />
                </View>
                <Text style={styles.sectionTitle}>{section.title}</Text>
              </View>

              {section.data.map((item) => {
                const currentIndex = globalIndex++;
                return (
                  <View key={currentIndex} style={styles.cardOuter}>
                    <LinearGradient
                      colors={[
                        "rgba(255,255,255,0.06)",
                        "rgba(255,255,255,0.02)",
                      ]}
                      style={styles.card}
                    >
                      <TouchableOpacity
                        style={styles.cardRow}
                        onPress={() => toggle(currentIndex)}
                      >
                        <View
                          style={[
                            styles.smallIcon,
                            { backgroundColor: item.color },
                          ]}
                        >
                          <Ionicons
                            name={item.icon as any}
                            size={14}
                            color="#fff"
                          />
                        </View>

                        <Text style={styles.question}>
                          {item.question}
                        </Text>

                        <Feather
                          name={
                            activeIndex === currentIndex
                              ? "chevron-up"
                              : "chevron-down"
                          }
                          size={18}
                          color="#9CA3AF"
                        />
                      </TouchableOpacity>

                      {activeIndex === currentIndex && (
                        <Text style={styles.answer}>
                          {item.answer}
                        </Text>
                      )}
                    </LinearGradient>
                  </View>
                );
              })}
            </View>
          ))}

          {/* SUPPORT CARD */}
          <LinearGradient
            colors={["#6d28d9", "#be185d"]}
            style={styles.supportCard}
          >
            <Feather name="mail" size={34} color="#fff" />
            <Text style={styles.supportTitle}>
              Vous ne trouvez pas votre réponse ?
            </Text>
            <Text style={styles.supportSubtitle}>
              Notre équipe est là pour vous aider !
            </Text>

            <TouchableOpacity>
              <LinearGradient
                colors={["#a855f7", "#ec4899"]}
                style={styles.supportButton}
              >
                <Text style={styles.supportButtonText}>
                  Contacter le Support
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { paddingBottom: 140 },
  wrapper: {
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
    paddingHorizontal: 20,
  },
  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    marginTop: 20,
  },
  sectionIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
  cardOuter: { marginBottom: 16, borderRadius: 22 },
  card: {
    borderRadius: 22,
    paddingVertical: 18,
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },
  cardRow: { flexDirection: "row", alignItems: "center" },
  smallIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  question: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  answer: {
    marginTop: 14,
    color: "#D1D5DB",
    fontSize: 14,
    lineHeight: 22,
  },
  supportCard: {
    marginTop: 40,
    padding: 30,
    borderRadius: 26,
    alignItems: "center",
  },
  supportTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginTop: 16,
    textAlign: "center",
  },
  supportSubtitle: {
    color: "#e5e7eb",
    fontSize: 14,
    marginTop: 8,
    marginBottom: 22,
    textAlign: "center",
  },
  supportButton: {
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 14,
  },
  supportButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
});