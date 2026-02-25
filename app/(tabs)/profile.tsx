import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const MAX_WIDTH = 520;

export default function ProfileScreen() {
  const router = useRouter();
  const [editMode, setEditMode] = useState(false);

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.brand}>TENSYRA</Text>

        {/* Header */}
        <View style={styles.headerRow}>
          <Pressable
            style={styles.backCircle}
            onPress={() => {
              if (editMode) setEditMode(false);
              else router.back();
            }}
          >
            <Text style={styles.backArrow}>←</Text>
          </Pressable>

          <View>
            <Text style={styles.pageTitle}>Profil</Text>
            <Text style={styles.pageSubtitle}>Gérez votre compte</Text>
          </View>
        </View>

        {/* ================= VIEW MODE ================= */}
        {!editMode && (
          <>
            <View style={styles.profileCard}>
              <View style={styles.avatarWrap}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarIcon}>👤</Text>
                </View>
                <View style={styles.cameraBadge}>
                  <Text style={styles.cameraText}>📷</Text>
                </View>
              </View>

              <Text style={styles.username}>Utilisateur</Text>

              <Pressable style={styles.shareBtn}>
                <Text style={styles.shareText}>🔗 Partager mon tag</Text>
              </Pressable>

              <View style={styles.statsGrid}>
                <Stat label="Âge" value="N/A" bg="#0f172a" />
                <Stat label="Taille" value="N/A cm" bg="#2e1065" />
                <Stat label="Poids" value="N/A kg" bg="#052e16" />
                <Stat label="Objectif" value="N/A kg" bg="#3b1406" />
              </View>

              <Pressable
                style={styles.editBtn}
                onPress={() => setEditMode(true)}
              >
                <Text style={styles.editText}>✏️ Modifier le Profil</Text>
              </Pressable>
            </View>

            <View style={styles.settingsCard}>
              <Setting title="Objectifs & Préférences ⭐" subtitle="Ajustez vos cibles nutritionnelles" />
              <Setting title="Notifications" subtitle="Gérez les paramètres de rappel" />
              <Setting title="Confidentialité & Sécurité" subtitle="Contrôlez vos données" />
              <Setting title="À Propos" subtitle="En savoir plus sur Tensyra" />
            </View>

            <Pressable style={styles.logoutBtn}>
              <Text style={styles.logoutText}>⎋ Se déconnecter</Text>
            </Pressable>

            <Text style={styles.deleteText}>Supprimer son compte</Text>
          </>
        )}

        {/* ================= EDIT MODE ================= */}
        {editMode && (
          <View style={[styles.profileCard, { paddingTop: 22 }]}>
            <Text style={styles.username}>Utilisateur</Text>

            {/* 2-column grid */}
            <View style={styles.formGrid}>
              <FormField label="Âge" />
              <FormField label="Taille (cm)" hint="Impact sur le calcul calorique" />
              <FormField label="Poids (kg)" hint="Poids actuel" />
              <FormField label="Poids cible (kg)" hint="Votre objectif" />
            </View>

            {/* Full width */}
            <FormField label="Objectif Principal" full />

            <View style={styles.formActions}>
              <Pressable
                style={styles.cancelBtn}
                onPress={() => setEditMode(false)}
              >
                <Text style={styles.cancelText}>Annuler</Text>
              </Pressable>

              <Pressable style={styles.saveBtn}>
                <Text style={styles.saveText}>💾 Sauvegarder</Text>
              </Pressable>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

/* ---------------- Components ---------------- */

function Stat({ label, value, bg }: any) {
  return (
    <View style={[styles.statBox, { backgroundColor: bg }]}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

function Setting({ title, subtitle }: any) {
  return (
    <Pressable style={styles.settingRow}>
      <View>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingSub}>{subtitle}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </Pressable>
  );
}

function FormField({ label, hint, full }: any) {
  return (
    <View style={{ width: full ? '100%' : '48%', marginBottom: 14 }}>
      <Text style={styles.formLabel}>{label}</Text>
      <View style={styles.inputMock} />
      {hint && <Text style={styles.formHint}>{hint}</Text>}
    </View>
  );
}

/* ---------------- Styles ---------------- */

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0b132b' },
  screen: { flex: 1, backgroundColor: '#0b132b' },

  container: {
    paddingTop: 36,
    paddingBottom: 260,
    alignItems: 'center',
  },

  brand: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 2.5,
    marginBottom: 34,
  },

  headerRow: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    paddingHorizontal: 16,
    gap: 14,
  },

  backCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1e293b',
    alignItems: 'center',
    justifyContent: 'center',
  },

  backArrow: { color: '#fff', fontSize: 20 },

  pageTitle: { color: '#fff', fontSize: 24, fontWeight: '700' },
  pageSubtitle: { color: '#94a3b8', fontSize: 14 },

  profileCard: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    backgroundColor: '#020617',
    borderRadius: 28,
    padding: 28,
    alignItems: 'center',
    marginBottom: 28,
  },

  avatarWrap: { marginBottom: 18 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#7c3aed',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarIcon: { fontSize: 36, color: '#fff' },

  cameraBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#9333ea',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cameraText: { color: '#fff', fontSize: 13 },

  username: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 18,
  },

  shareBtn: {
    borderWidth: 1,
    borderColor: '#7c3aed',
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginBottom: 26,
  },

  shareText: { color: '#c084fc', fontSize: 14 },

  statsGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
    marginBottom: 28,
  },

  statBox: {
    width: '48%',
    height: 82,
    borderRadius: 18,
    padding: 16,
    justifyContent: 'center',
  },

  statLabel: { color: '#cbd5f5', fontSize: 13 },
  statValue: { color: '#fff', fontSize: 18, fontWeight: '700' },

  editBtn: {
    width: '100%',
    height: 58,
    borderRadius: 20,
    backgroundColor: '#7c3aed',
    alignItems: 'center',
    justifyContent: 'center',
  },

  editText: { color: '#fff', fontSize: 16, fontWeight: '600' },

  settingsCard: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    backgroundColor: '#020617',
    borderRadius: 28,
    paddingVertical: 12,
    marginBottom: 24,
  },

  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 24,
  },

  settingTitle: { color: '#fff', fontSize: 15, fontWeight: '500' },
  settingSub: { color: '#94a3b8', fontSize: 13, marginTop: 4 },
  chevron: { color: '#94a3b8', fontSize: 20 },

  logoutBtn: {
    width: '100%',
    maxWidth: MAX_WIDTH,
    height: 56,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#ef4444',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  logoutText: { color: '#ef4444', fontSize: 15, fontWeight: '600' },
  deleteText: { color: '#64748b', fontSize: 13 },

  /* Edit form */
  formGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  formLabel: { color: '#cbd5f5', fontSize: 13, marginBottom: 6 },
  inputMock: {
    height: 44,
    borderRadius: 10,
    backgroundColor: '#1e293b',
  },
  formHint: { color: '#64748b', fontSize: 11, marginTop: 4 },

  formActions: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 18,
  },

  cancelBtn: {
    flex: 1,
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#475569',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cancelText: { color: '#cbd5f5', fontSize: 14 },

  saveBtn: {
    flex: 1,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#7c3aed',
    alignItems: 'center',
    justifyContent: 'center',
  },

  saveText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});
 