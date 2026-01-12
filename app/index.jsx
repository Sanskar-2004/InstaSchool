import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from './ThemeContext';

export default function Home() {
  const router = useRouter();
  const { isDarkMode, toggleTheme, colors } = useAppTheme();

  const styles = StyleSheet.create({
    container: {
      padding: 24,
      paddingTop: 40,
      backgroundColor: colors.background,
      flexGrow: 1,
    },
    header: {
      alignItems: 'center',
      marginBottom: 18,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    headerLeft: {
      flex: 1,
      alignItems: 'center',
    },
    title: {
      fontSize: 32,
      fontWeight: '800',
      color: colors.primary,
    },
    tag: {
      marginTop: 6,
      color: colors.muted,
      fontSize: 14,
    },
    themeButton: {
      padding: 8,
    },
    heroCard: {
      backgroundColor: colors.card,
      padding: 18,
      borderRadius: 14,
      elevation: 6,
      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowOffset: { width: 0, height: 6 },
      shadowRadius: 12,
      marginBottom: 20,
    },
    heroTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 8,
    },
    heroText: {
      color: colors.muted,
      fontSize: 15,
      lineHeight: 20,
      marginBottom: 14,
    },
    loginButton: {
      backgroundColor: colors.primary,
      paddingVertical: 12,
      borderRadius: 10,
      alignItems: 'center',
    },
    loginText: {
      color: '#fff',
      fontWeight: '700',
      fontSize: 16,
    },
    features: {
      marginTop: 6,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: colors.primary,
      marginBottom: 12,
    },
    featureItem: {
      backgroundColor: colors.card,
      padding: 14,
      borderRadius: 12,
      marginBottom: 10,
      elevation: 3,
    },
    featureTitle: {
      fontSize: 15,
      color: colors.text,
      fontWeight: '700',
    },
    featureText: {
      color: colors.muted,
      marginTop: 6,
      fontSize: 14,
    },
    footer: {
      color: colors.muted,
      textAlign: 'center',
      marginTop: 18,
    },
  });

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <StatusBar backgroundColor={colors.primary} barStyle={isDarkMode ? 'light-content' : 'light-content'} />

      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.title}>InstaSchool</Text>
          <Text style={styles.tag}>Smart. Simple. School management.</Text>
        </View>
        <TouchableOpacity style={styles.themeButton} onPress={toggleTheme}>
          <Ionicons
            name={isDarkMode ? 'sunny' : 'moon'}
            size={24}
            color={colors.primary}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.heroCard}>
        <Text style={styles.heroTitle}>A modern, lightweight school app</Text>
        <Text style={styles.heroText}>
          Manage students, teachers, fees, attendance, and results — all from one clean
          and responsive app. Built for administrators, teachers, and parents.
        </Text>

        <TouchableOpacity style={styles.loginButton} onPress={() => router.push('/login_page')}>
          <Text style={styles.loginText}>Sign In / Login</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.features}>
        <Text style={styles.sectionTitle}>Key Features</Text>

        <View style={styles.featureItem}>
          <Text style={styles.featureTitle}>Unified Dashboard</Text>
          <Text style={styles.featureText}>Quick overview of attendance, fees and notifications.</Text>
        </View>

        <View style={styles.featureItem}>
          <Text style={styles.featureTitle}>Attendance & Exams</Text>
          <Text style={styles.featureText}>Mark attendance, enter marks and review performance.</Text>
        </View>

        <View style={styles.featureItem}>
          <Text style={styles.featureTitle}>Secure Logins</Text>
          <Text style={styles.featureText}>Role-based access for students, teachers and administrators.</Text>
        </View>

        <View style={styles.featureItem}>
          <Text style={styles.featureTitle}>Payments & Fees</Text>
          <Text style={styles.featureText}>Track installments, generate receipts and send reminders.</Text>
        </View>
      </View>


      <Text style={styles.footer}>© {new Date().getFullYear()} InstaSchool</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({});
