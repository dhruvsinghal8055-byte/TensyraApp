import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Header() {
  const router = useRouter();

  const handleLogoPress = () => {
    router.replace('/');   // 🔥 always go to home
  };

  return (
    <View style={styles.container}>
      
      {/* 🔥 LOGO CLICKABLE */}
      <TouchableOpacity
        onPress={handleLogoPress}
        activeOpacity={0.7}
      >
        <Text style={styles.logo}>TENSYRA</Text>
      </TouchableOpacity>

      {/* PROFILE ICON */}
      <TouchableOpacity
        style={styles.profileCircle}
        onPress={() => router.push('/profile')}
        activeOpacity={0.7}
      >
        <Ionicons name="person-outline" size={18} color="#fff" />
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#081426',
  },

  logo: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 3,
  },

  profileCircle: {
    position: 'absolute',
    right: 20,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
