# Project Source Code

## File Overview

Here is a quick breakdown of what each file does in this project:

| File Pattern | Description |
| :--- | :--- |
| **Configuration** | |
| `package.json` | Project dependencies, scripts (start, android, ios), and metadata. |
| `app.json` | Expo configuration (App name, icon, splash screen, permissions). |
| **Core & Theme** | |
| `app/_layout.jsx` | The root component. Wraps the app in Providers (Theme, Safe Area) and sets up navigation. |
| `app/ThemeContext.js` | Manages the Dark/Light mode state and persists it to storage. |
| `app/theme.js` | Defines the actual color palettes for the app. |
| **Screens (Pages)** | |
| `app/index.jsx` | **Landing Page**. The first screen users see with the "InstaSchool" hero section and login button. |
| `app/login_page.jsx` | **Auth Screen**. Handles login for Students, Teachers, Principals, and Accountants. |
| `app/principal_page.jsx` | **Principal Dashboard**. Shows stats, leave approvals, circulars, and student search. |
| `app/teacher_page.jsx` | **Teacher Dashboard**. Attendance marking, student lists, and class management. |
| `app/student_page.jsx` | **Student Dashboard**. View profile, marks, and attendance. |
| `app/accountant_page.jsx` | **Accountant Dashboard**. Fee collection and financial records. |
| **Components** | |
| `app/components/*.jsx` | Reusable UI bits (Dashboards cards, Search bars, Lists) used primarily in the Principal view. |

---



## package.json

`$ext
{
  "name": "majorproject",
  "version": "1.0.0",
  "main": "expo-router/entry",
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web"
  },
  "dependencies": {
    "@react-native-async-storage/async-storage": "^2.2.0",
    "expo": "~54.0.13",
    "expo-constants": "~18.0.9",
    "expo-linking": "~8.0.8",
    "expo-router": "~6.0.11",
    "expo-status-bar": "~3.0.8",
    "react": "19.1.0",
    "react-native": "0.81.4",
    "react-native-safe-area-context": "~5.6.0",
    "react-native-screens": "~4.16.0"
  },
  "private": true
}
``n

## app.json

`$ext
{
  "expo": {
    "scheme": "majorproject",
    "name": "MajorProject",
    "slug": "MajorProject",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "newArchEnabled": true,
    "splash": {
      "image": "./assets/splash-icon.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "edgeToEdgeEnabled": true
    },
    "web": {
      "favicon": "./assets/favicon.png"
    },
    "plugins": [
      "expo-router"
    ]
  }
}
``n

## app/ThemeContext.js

`$ext
import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import theme from './theme';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load theme preference on mount
  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const saved = await AsyncStorage.getItem('themePreference');
      if (saved !== null) {
        setIsDarkMode(saved === 'dark');
      }
    } catch (e) {
      console.log('Error loading theme preference:', e);
    }
  };

  const toggleTheme = async () => {
    try {
      const newMode = !isDarkMode;
      setIsDarkMode(newMode);
      await AsyncStorage.setItem('themePreference', newMode ? 'dark' : 'light');
    } catch (e) {
      console.log('Error saving theme preference:', e);
    }
  };

  const getColors = () => {
    if (isDarkMode) {
      return {
        primary: '#0B3D91',
        primaryDark: '#0E7CCC',
        background: '#1A1A2E',
        card: '#16213E',
        text: '#FFFFFF',
        muted: '#A0A0A0',
        border: '#2D3E5F',
        danger: '#E04B4B',
        subtle: '#0F1729',
        success: '#3ac569',
      };
    }
    return {
      primary: '#0B3D91',
      primaryDark: '#0E7CCC',
      background: '#F6F9FC',
      card: '#FFFFFF',
      text: '#09203F',
      muted: '#556877',
      border: '#E6EDF6',
      danger: '#E04B4B',
      subtle: '#FBFDFF',
      success: '#3ac569',
    };
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, colors: getColors() }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    // Provide a safe fallback so components don't crash if rendered outside ThemeProvider
    return {
      isDarkMode: false,
      toggleTheme: () => {},
      colors: theme.colors || {
        primary: '#0B3D91',
        primaryDark: '#0E7CCC',
        background: '#F6F9FC',
        card: '#FFFFFF',
        text: '#09203F',
        muted: '#556877',
        border: '#E6EDF6',
        danger: '#E04B4B',
        subtle: '#FBFDFF',
        success: '#3ac569',
      },
    };
  }
  return context;
};
``n

## app/_layout.jsx

`$ext
// app/_layout.js
import React from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './ThemeContext';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
          <StatusBar
            barStyle="dark-content"
            backgroundColor="#F6F9FC"
          />
          <Stack
            screenOptions={{
              headerShown: false,
              headerStyle: { backgroundColor: '#0B3D91' },
              headerTintColor: '#fff',
              contentStyle: { backgroundColor: '#F6F9FC' },
            }}
          />
        </SafeAreaView>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F9FC',
  },
});
``n

## app/accountant_page.jsx

`$ext
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from "react-native";
import { router } from "expo-router"; // Make sure you're using expo-router
import { useAppTheme } from './ThemeContext';

// Mock student data
const mockStudents = [
  {
    rollNo: "101",
    name: "Aryan",
    gender: "Male",
    dob: "2009-05-12",
    class: "Class 9",
    fatherName: "Mr. Kumar",
    motherName: "Mrs. Kumar",
    contactNo: "9876543210",
    emailId: "aryan@example.com",
    aadharId: "1234-5678-9012",
    fee: "5000",
  },
  {
    rollNo: "102",
    name: "Neha",
    gender: "Female",
    dob: "22-07-2007",
    class: "Class 9",
    fatherName: "Mr. Sharma",
    motherName: "Mrs. Sharma",
    contactNo: "9876543211",
    emailId: "neha@example.com",
    aadharId: "1234-5678-9013",
    fee: "5000",
  },
];

// Format label function
const formatLabel = (key) =>
  key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());

// Styles factory â€” creates styles using runtime `colors`
const makeStyles = (colors) => StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    paddingTop: 10,
    backgroundColor: colors.background,
  },
  
  // Header Card
  headerCard: { 
    backgroundColor: colors.card, 
    borderRadius: 16, 
    padding: 20, 
    marginBottom: 24, 
    elevation: 5,
    shadowColor: colors.primary,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  headerTitle: { fontSize: 28, fontWeight: '800', color: colors.primary, marginBottom: 4 },
  headerSubtitle: { fontSize: 16, color: colors.muted, marginBottom: 12 },
  headerInfo: { flexDirection: 'row', justifyContent: 'space-between' },
  headerInfoItem: { flex: 1, alignItems: 'center' },
  headerInfoLabel: { fontSize: 12, color: colors.muted, marginBottom: 4 },
  headerInfoValue: { fontSize: 16, fontWeight: '700', color: colors.primary },
  
  header: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.primary,
    textAlign: 'left',
    marginBottom: 12,
    marginTop: 16,
  },
  subHeader: {
    fontSize: 16,
    color: colors.muted,
    textAlign: 'center',
    marginBottom: 25,
  },
  
  // Cards
  card: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 12,
  },
  
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 6,
  },
  input: {
    height: 50,
    backgroundColor: colors.background,
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 12,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "bold",
  },
  errorText: {
    color: colors.danger,
    fontSize: 14,
    marginBottom: 8,
  },
  modalContainer: {
    flexGrow: 1,
    padding: 25,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 15,
  },
  studentCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  detailRow: {
    flexDirection: "row",
    marginBottom: 6,
    flexWrap: "wrap",
  },
  value: {
    fontSize: 16,
    color: '#2c3e50',
  },
});

// Student Details Modal â€” receives `styles` from parent
const StudentModal = ({ visible, onClose, student, styles }) => {
  if (!student) return null;

  const visibleFields = [
    "name",
    "gender",
    "dob",
    "class",
    "fatherName",
    "motherName",
    "contactNo",
    "emailId",
    "aadharId",
    "fee",
  ];

  return (
    <Modal animationType="slide" visible={visible} onRequestClose={onClose}>
      <ScrollView contentContainerStyle={styles.modalContainer}>
        <Text style={styles.modalTitle}>ðŸŽ“ Student Details</Text>
        <View style={styles.studentCard}>
          {visibleFields.map((field, idx) => (
            <View key={idx} style={styles.detailRow}>
              <Text style={styles.label}>{formatLabel(field)}: </Text>
              <Text style={styles.value}>{student[field]}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.button} onPress={onClose}>
          <Text style={styles.buttonText}>Close</Text>
        </TouchableOpacity>
      </ScrollView>
    </Modal>
  );
};

// Main Accountant Page
const AccountantPage = () => {
  const [roll, setRoll] = useState("");
  const [student, setStudent] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [error, setError] = useState("");

  const searchStudent = () => {
    const found = mockStudents.find((s) => s.rollNo === roll.trim());
    if (!found) {
      setError("Student not found");
      setStudent(null);
      return;
    }
    setError("");
    setStudent(found);
    setModalVisible(true);
  };

  const { colors } = useAppTheme();

  const styles = makeStyles(colors);

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />

      {/* Header Card */}
      <View style={styles.headerCard}>
        <Text style={styles.headerTitle}>Accountant Portal</Text>
        <Text style={styles.headerSubtitle}>Financial Management</Text>
        <View style={styles.headerInfo}>
          <View style={styles.headerInfoItem}>
            <Text style={styles.headerInfoLabel}>Students</Text>
            <Text style={styles.headerInfoValue}>100+</Text>
          </View>
          <View style={styles.headerInfoItem}>
            <Text style={styles.headerInfoLabel}>Fees Due</Text>
            <Text style={styles.headerInfoValue}>â‚¹50K</Text>
          </View>
          <View style={styles.headerInfoItem}>
            <Text style={styles.headerInfoLabel}>Collected</Text>
            <Text style={styles.headerInfoValue}>â‚¹100K</Text>
          </View>
        </View>
      </View>

      <Text style={styles.header}>ðŸ” Search Student Records</Text>

      <Text style={styles.label}>Roll No.</Text>
      <TextInput
        style={styles.input}
        value={roll}
        onChangeText={(text) => {
          setRoll(text);
          if (error) setError("");
        }}
        placeholder="Enter Roll Number"
        placeholderTextColor="#aaa"
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={searchStudent}>
        <Text style={styles.buttonText}>Search</Text>
      </TouchableOpacity>

      {/* Logout Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.danger, marginTop: 15 }]}
        onPress={() => router.replace("/login_page")}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>

      <StudentModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        student={student}
        styles={styles}
      />
    </ScrollView>
  );
};

export default AccountantPage;


``n

## app/index.jsx

`$ext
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
          Manage students, teachers, fees, attendance, and results â€” all from one clean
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


      <Text style={styles.footer}>Â© {new Date().getFullYear()} InstaSchool</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({});
``n

## app/login_page.jsx

`$ext
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StatusBar,
  StyleSheet,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Image,
} from 'react-native';
import { useAppTheme } from './ThemeContext';

const Login = () => {
  const [username, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(true);
  const [selectedRole, setSelectedRole] = useState('student');
  const router = useRouter();

  const { colors } = useAppTheme();
  const theme = require('./theme').default;

  const makeStyles = (colors) => StyleSheet.create({
    card: { backgroundColor: colors.card, borderRadius: 16, paddingVertical: 30, paddingHorizontal: 22, width: '100%', elevation: 10, shadowColor: colors.primary, shadowOpacity: 0.06, shadowRadius: 12, shadowOffset: { width: 0, height: 6 } },
    header: { fontSize: 28, fontWeight: '800', textAlign: 'center', color: colors.primary },
    subHeader: { fontSize: 15, color: colors.muted, textAlign: 'center', marginBottom: 18 },
    label: { fontSize: 15, fontWeight: '500', color: colors.text, marginBottom: 6, marginTop: 10 },
    input: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, paddingVertical: 10, paddingHorizontal: 12, fontSize: 16, color: colors.text, backgroundColor: colors.background },
    passwordContainer: { flexDirection: 'row', alignItems: 'center' },
    eyeButton: { paddingHorizontal: 10 },
    eyeIcon: { width: 24, height: 24, resizeMode: 'contain' },
    button: { backgroundColor: colors.primary, borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 18 },
    buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
    linkButton: { marginTop: 12, alignItems: 'center' },
    linkText: { color: colors.primary, fontSize: 14, fontWeight: '600' },
    radioGroup: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 25 },
    radioWrapper: { flexDirection: 'row', alignItems: 'center' },
    radioCircle: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: colors.primary, marginRight: 8 },
    radioSelected: { backgroundColor: colors.primary },
    radioText: { fontSize: 15, color: colors.text },
    footerText: { textAlign: 'center', color: colors.muted, fontSize: 12, marginTop: 18 },
  });

  const styles = makeStyles(colors);

  const handleLogin = () => {
    if (!username || !password) {
      Alert.alert('Missing Fields', 'Please enter both username and password.');
      return;
    }
    if (password !== '123456') {
      Alert.alert('âŒ Login Failed', 'Invalid password.');
      return;
    }
    if (selectedRole === 'student' && username === 'sanskar') {
      Alert.alert('âœ… Login Successful', `Welcome Student: ${username}`);
      router.replace('/student_page');
    } else if (selectedRole === 'faculty' && username === 'teacher') {
      Alert.alert('âœ… Login Successful', 'Welcome Teacher!');
      router.replace('/teacher_page');
    } else if (selectedRole === 'faculty' && username === 'accountant') {
      Alert.alert('âœ… Login Successful', 'Welcome Accountant!');
      router.replace('/accountant_page');
    } else if (selectedRole === 'faculty' && username === 'principal') {
      Alert.alert('âœ… Login Successful', 'Welcome Principal!');
      router.replace('/principal_page');
    } else {
      Alert.alert('âŒ Login Failed', 'Invalid username for selected role.');
    }
  };

  const RadioButton = ({ label, value }) => (
    <TouchableOpacity
      style={styles.radioWrapper}
      onPress={() => setSelectedRole(value)}
      activeOpacity={0.7}
    >
      <View
        style={[
          styles.radioCircle,
          selectedRole === value && styles.radioSelected,
        ]}
      />
      <Text style={styles.radioText}>{label}</Text>
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 20,
          paddingTop: 40,
        }}
        keyboardShouldPersistTaps="handled"
      >
        <StatusBar backgroundColor={colors.primary} barStyle="light-content" />

        <View style={styles.card}>
          <Text style={styles.header}>Welcome ðŸ‘‹</Text>
          <Text style={styles.subHeader}>Sign in to access your dashboard</Text>

          {/* Role Selection */}
          <View style={styles.radioGroup}>
            <RadioButton label="Student" value="student" />
            <RadioButton label="Faculty" value="faculty" />
          </View>

          {/* Username Input */}
          <Text style={styles.label}>Username</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your username"
            placeholderTextColor="#888"
            onChangeText={setUserName}
            value={username}
          />

          {/* Password Input */}
          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Enter your password"
              placeholderTextColor="#888"
              secureTextEntry={passwordVisible}
              onChangeText={setPassword}
              value={password}
            />
            <TouchableOpacity
              onPress={() => setPasswordVisible(!passwordVisible)}
              style={styles.eyeButton}
            >
              <Image
                source={
                  passwordVisible
                    ? require('../assets/images/eye.png')
                    : require('../assets/images/hidden.png')
                }
                style={styles.eyeIcon}
              />
            </TouchableOpacity>
          </View>

          {/* Login Button */}
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkButton} onPress={() => router.push('/') }>
            <Text style={styles.linkText}>â† Back to Home</Text>
          </TouchableOpacity>

          {/* Footer */}
          <Text style={styles.footerText}>
            Â© {new Date().getFullYear()} InstaSchool. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};


export default Login;
``n

## app/principal_page.jsx

`$ext
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  Alert,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAppTheme } from './ThemeContext';
import DashboardStats from './components/DashboardStats';
import LeaveApprovalList from './components/LeaveApprovalList';
import SendCircular from './components/SendCircular';
import StudentLookup from './components/StudentLookup';

// Sample Data
const teachers = [
  { id: '1', name: 'John Doe', subject: 'Mathematics', salary: 75000 },
  { id: '2', name: 'Jane Smith', subject: 'Science', salary: 80000 },
];

const students = [
  { id: '1', name: 'Alice Johnson', grade: '10', teacher: 'John Doe', marks: { Math: 95, Science: 88 } },
  { id: '2', name: 'Bob Williams', grade: '11', teacher: 'Jane Smith', marks: { Math: 75, Science: 80 } },
];

// Styles Factory
const makeStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  
  // Header Card
  headerCard: { 
    backgroundColor: colors.card, 
    borderRadius: 16, 
    padding: 20, 
    marginBottom: 24, 
    elevation: 5,
    shadowColor: colors.primary,
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  headerTitle: { fontSize: 28, fontWeight: '800', color: colors.primary, marginBottom: 4 },
  headerSubtitle: { fontSize: 16, color: colors.muted, marginBottom: 12 },
  headerInfo: { flexDirection: 'row', justifyContent: 'space-between' },
  headerInfoItem: { flex: 1, alignItems: 'center' },
  headerInfoLabel: { fontSize: 12, color: colors.muted, marginBottom: 4 },
  headerInfoValue: { fontSize: 16, fontWeight: '700', color: colors.primary },
  
  header: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 12,
    marginTop: 16,
  },
  subHeader: {
    fontSize: 16,
    color: colors.muted,
    marginBottom: 20,
    textAlign: 'center',
  },
  logoutButton: {
    marginTop: 24,
    backgroundColor: colors.danger,
    paddingVertical: 14,
    borderRadius: 12,
    elevation: 3,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  screenContainer: {
    paddingHorizontal: 0,
    paddingVertical: 10,
    backgroundColor: colors.background,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: colors.card,
    padding: 18,
    borderRadius: 14,
    marginVertical: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    position: 'relative',
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
  },
  cardSubtitle: {
    fontSize: 16,
    color: colors.text,
    marginTop: 4,
  },
  backButton: {
    marginTop: 15,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: colors.primary,
    borderRadius: 8,
  },
  backText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '700',
  },
  detailText: {
    fontSize: 16,
    color: colors.text,
    marginVertical: 8,
  },
  paymentCard: {
    width: '100%',
    backgroundColor: colors.card,
    padding: 18,
    borderRadius: 12,
    marginVertical: 8,
    elevation: 5,
  },
  sendButton: {
    marginTop: 10,
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  sendText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
});

function PrincipalDashboard() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const styles = makeStyles(colors);
  const [screen, setScreen] = useState('Dashboard');
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const renderScreen = () => {
    switch (screen) {
      case 'TeacherManagement':
        return <TeacherManagement />;
      case 'TeacherDetails':
        return <TeacherDetails teacher={selectedTeacher} />;
      case 'StudentManagement':
        return <StudentManagement />;
      case 'StudentDetails':
        return <StudentDetails student={selectedStudent} />;
      case 'PaymentScreen':
        return <PaymentScreen />;
      default:
        return <Dashboard />;
    }
  };

  // ----------------------------
  // Screens
  // ----------------------------
  const Dashboard = () => (
    <ScrollView style={styles.screenContainer} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Header Card */}
      <View style={styles.headerCard}>
        <Text style={styles.headerTitle}>Principal Dashboard</Text>
        <Text style={styles.headerSubtitle}>School Management System</Text>
        <View style={styles.headerInfo}>
          <View style={styles.headerInfoItem}>
            <Text style={styles.headerInfoLabel}>Students</Text>
            <Text style={styles.headerInfoValue}>500+</Text>
          </View>
          <View style={styles.headerInfoItem}>
            <Text style={styles.headerInfoLabel}>Teachers</Text>
            <Text style={styles.headerInfoValue}>50</Text>
          </View>
          <View style={styles.headerInfoItem}>
            <Text style={styles.headerInfoLabel}>Classes</Text>
            <Text style={styles.headerInfoValue}>20</Text>
          </View>
        </View>
      </View>

      <Text style={styles.header}>Management Overview</Text>

      <DashboardStats />
      <LeaveApprovalList />
      <SendCircular />
      <StudentLookup />

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => router.replace('/login_page')}
      >
        <Text style={styles.logoutText}>ðŸšª Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  // ----------------------------
  // Other Screens
  // ----------------------------
  const TeacherManagement = () => (
    <View style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Teachers Directory</Text>
      <FlatList
        data={teachers}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => {
              setSelectedTeacher(item);
              setScreen('TeacherDetails');
            }}
          >
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSubtitle}>{item.subject}</Text>
            <Ionicons
              name="chevron-forward-outline"
              size={20}
              color="#888"
              style={{ position: 'absolute', right: 15, top: 25 }}
            />
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity style={styles.backButton} onPress={() => setScreen('Dashboard')}>
        <Text style={styles.backText}>â† Back to Dashboard</Text>
      </TouchableOpacity>
    </View>
  );

  const TeacherDetails = ({ teacher }) => (
    <View style={styles.screenContainer}>
      <Text style={styles.screenTitle}>{teacher.name}</Text>
      <Text style={styles.detailText}>Subject: {teacher.subject}</Text>
      <Text style={styles.detailText}>Salary: â‚¹{teacher.salary}</Text>
      <TouchableOpacity style={styles.backButton} onPress={() => setScreen('TeacherManagement')}>
        <Text style={styles.backText}>â† Back to Teachers</Text>
      </TouchableOpacity>
    </View>
  );

  const StudentManagement = () => (
    <View style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Students Directory</Text>
      <FlatList
        data={students}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => {
              setSelectedStudent(item);
              setScreen('StudentDetails');
            }}
          >
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSubtitle}>Grade {item.grade}</Text>
            <Ionicons
              name="chevron-forward-outline"
              size={20}
              color="#888"
              style={{ position: 'absolute', right: 15, top: 25 }}
            />
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity style={styles.backButton} onPress={() => setScreen('Dashboard')}>
        <Text style={styles.backText}>â† Back to Dashboard</Text>
      </TouchableOpacity>
    </View>
  );

  const StudentDetails = ({ student }) => (
    <ScrollView contentContainerStyle={styles.screenContainer}>
      <Text style={styles.screenTitle}>{student.name}</Text>
      <Text style={styles.detailText}>Grade: {student.grade}</Text>
      <Text style={styles.detailText}>Teacher: {student.teacher}</Text>
      <Text style={[styles.detailText, { marginTop: 10 }]}>Marks:</Text>
      {Object.entries(student.marks).map(([subject, mark]) => (
        <Text key={subject} style={styles.detailText}>
          {subject}: {mark}
        </Text>
      ))}
      <TouchableOpacity style={styles.backButton} onPress={() => setScreen('StudentManagement')}>
        <Text style={styles.backText}>â† Back to Students</Text>
      </TouchableOpacity>
    </ScrollView>
  );

  const PaymentScreen = () => (
    <View style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Salary Payments</Text>
      <FlatList
        data={teachers}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 30 }}
        renderItem={({ item }) => (
          <View style={styles.paymentCard}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSubtitle}>â‚¹{item.salary}</Text>
            <TouchableOpacity
              style={styles.sendButton}
              onPress={() => alert(`Salary sent to ${item.name}`)}
            >
              <Text style={styles.sendText}>Send Salary</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <TouchableOpacity
        style={[styles.sendButton, { marginTop: 10 }]}
        onPress={() => alert('Salary sent to all teachers')}
      >
        <Text style={styles.sendText}>Send to All</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.backButton} onPress={() => setScreen('Dashboard')}>
        <Text style={styles.backText}>â† Back to Dashboard</Text>
      </TouchableOpacity>
    </View>
  );

  return renderScreen();
}

export default PrincipalDashboard;
``n

## app/student_page.jsx

`$ext
// app/studentpage.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";
import { useAppTheme } from './ThemeContext';

export default function StudentPage() {
  const router = useRouter();

  const { colors } = useAppTheme();
  const theme = require('./theme').default;

  const makeStyles = (colors, theme) => StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: colors.background, paddingBottom: 20, paddingTop: 10, paddingHorizontal: 16 },
    
    // Header Section
    headerCard: { 
      backgroundColor: colors.card, 
      borderRadius: 16, 
      padding: 20, 
      marginBottom: 24, 
      elevation: 5,
      shadowColor: colors.primary,
      shadowOpacity: 0.08,
      shadowOffset: { width: 0, height: 4 },
      shadowRadius: 8,
    },
    headerTitle: { fontSize: 28, fontWeight: '800', color: colors.primary, marginBottom: 4 },
    headerSubtitle: { fontSize: 16, color: colors.muted, marginBottom: 16 },
    headerInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    headerInfoItem: { flex: 1, alignItems: 'center' },
    headerInfoLabel: { fontSize: 12, color: colors.muted, marginBottom: 4 },
    headerInfoValue: { fontSize: 18, fontWeight: '700', color: colors.primary },
    
    // Menu Section
    title: { fontSize: 20, fontWeight: '800', color: colors.primary, marginBottom: 12, marginTop: 16 },
    menuContainer: { marginBottom: 24, gap: 10 },
    menuButton: { 
      backgroundColor: colors.primary, 
      paddingVertical: 14, 
      borderRadius: 12, 
      marginBottom: 8, 
      alignItems: 'center',
      elevation: 3,
      shadowColor: colors.primary,
      shadowOpacity: 0.1,
      shadowOffset: { width: 0, height: 2 },
      shadowRadius: 4,
    },
    menuButtonActive: { 
      backgroundColor: colors.primaryDark || colors.primary,
    },
    menuButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
    
    // Content Cards
    sectionCard: { 
      backgroundColor: colors.card, 
      borderRadius: 14, 
      padding: 18, 
      marginBottom: 20, 
      elevation: 3,
      shadowColor: '#000',
      shadowOpacity: 0.06,
      shadowOffset: { width: 0, height: 2 },
      shadowRadius: 6,
      borderLeftWidth: 4,
      borderLeftColor: colors.primary,
    },
    sectionTitle: { fontSize: 20, fontWeight: '700', color: colors.primary, marginBottom: 14 },
    divider: { borderBottomWidth: 1, borderBottomColor: colors.border, marginBottom: 14 },
    row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.subtle },
    rowLast: { borderBottomWidth: 0 },
    key: { fontWeight: '600', color: colors.text, flex: 1, fontSize: 14 },
    value: { color: colors.muted, flex: 1, textAlign: 'right', fontSize: 14, fontWeight: '500' },
    
    // Exam Section
    examSection: { marginBottom: 16 },
    examHeader: { fontSize: 16, fontWeight: '700', color: colors.primary, marginBottom: 10, paddingBottom: 8, borderBottomWidth: 2, borderBottomColor: colors.primary },
    
    // Notifications & Documents
    bullet: { color: colors.text, fontSize: 15, marginBottom: 10, lineHeight: 22, paddingLeft: 8 },
    link: { color: colors.primary, fontSize: 15, textDecorationLine: "underline", marginBottom: 10, paddingLeft: 8 },
    
    // Status Badges
    paidBadge: { color: '#27AE60', fontWeight: '700', fontSize: 14 },
    pendingBadge: { color: '#E74C3C', fontWeight: '700', fontSize: 14 },
    percentageGood: { color: '#27AE60', fontWeight: '700' },
    percentageBad: { color: '#E74C3C', fontWeight: '700' },
    
    // Buttons
    logout: { 
      backgroundColor: colors.danger, 
      paddingVertical: 14, 
      borderRadius: 12, 
      alignItems: 'center', 
      marginTop: 24,
      marginBottom: 10,
      elevation: 3,
      shadowColor: colors.danger,
      shadowOpacity: 0.1,
      shadowOffset: { width: 0, height: 2 },
      shadowRadius: 4,
    },
    logoutText: { color: '#fff', fontWeight: '700', fontSize: 16 },
    
    footer: { textAlign: 'center', color: colors.muted, marginTop: 12, marginBottom: 16, fontSize: 12 },
  });

  const styles = makeStyles(colors, theme);

  const student = {
    name: "Sanskar Dubey",
    class: "12",
    section: "A",
    father: "Subhash Dubey",
    aadhar: "0000-0000-0000",
    dob: "23-04-2004",
    address: "123 Main Street, Bangalore",

    // Attendance info
    totalDays: 220,
    presentDays: 210,

    // Marks for Four Exams
    marks: {
      FA1: { English: 85, Hindi: 88, Maths: 90, Science: 86, Social: 89, PHE: 98, Computer: 92 },
      SA1: { English: 82, Hindi: 90, Maths: 91, Science: 84, Social: 88, PHE: 96, Computer: 94 },
      FA2: { English: 88, Hindi: 87, Maths: 93, Science: 89, Social: 90, PHE: 99, Computer: 91 },
      SA2: { English: 90, Hindi: 89, Maths: 95, Science: 90, Social: 92, PHE: 97, Computer: 96 },
    },

    // Fees
    fees: {
      first: "Paid",
      second: "Pending",
      third: "Pending",
    },

    notifications: [
      "Science Homework uploaded",
      "PTM scheduled on 15 Oct",
      "Mid-term syllabus updated",
    ],

    documents: [
      { name: "Syllabus.pdf", link: "https://example.com/syllabus.pdf" },
      { name: "Homework.pdf", link: "https://example.com/hw.pdf" },
      { name: "Admit Card.pdf", link: "https://example.com/admit.pdf" },
    ],
  };

  const [selectedSection, setSelectedSection] = useState(null);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* HEADER CARD WITH QUICK INFO */}
      <View style={styles.headerCard}>
        <Text style={styles.headerTitle}>{student.name}</Text>
        <Text style={styles.headerSubtitle}>Class {student.class} - Section {student.section}</Text>
        <View style={styles.headerInfo}>
          <View style={styles.headerInfoItem}>
            <Text style={styles.headerInfoLabel}>Attendance</Text>
            <Text style={styles.headerInfoValue}>{((student.presentDays / student.totalDays) * 100).toFixed(0)}%</Text>
          </View>
          <View style={styles.headerInfoItem}>
            <Text style={styles.headerInfoLabel}>Father</Text>
            <Text style={styles.headerInfoValue}>{student.father.split(' ')[0]}</Text>
          </View>
          <View style={styles.headerInfoItem}>
            <Text style={styles.headerInfoLabel}>DOB</Text>
            <Text style={styles.headerInfoValue}>{student.dob}</Text>
          </View>
        </View>
      </View>

      {/* SECTION TITLE */}
      <Text style={styles.title}>Dashboard Sections</Text>

      {/* MENU BUTTONS */}
      <View style={styles.menuContainer}>
        <MenuButton 
          label="ðŸ“Œ Basic Student Info" 
          onPress={() => setSelectedSection("basic")} 
          styles={styles}
          isActive={selectedSection === "basic"}
        />
        <MenuButton 
          label="ðŸ“˜ Academic Performance" 
          onPress={() => setSelectedSection("performance")} 
          styles={styles}
          isActive={selectedSection === "performance"}
        />
        <MenuButton 
          label="ðŸ’³ Fees & Installments" 
          onPress={() => setSelectedSection("fees")} 
          styles={styles}
          isActive={selectedSection === "fees"}
        />
        <MenuButton 
          label="ðŸ“¢ Notifications & Documents" 
          onPress={() => setSelectedSection("notifications")} 
          styles={styles}
          isActive={selectedSection === "notifications"}
        />
        <MenuButton 
          label="ðŸ“Š Attendance Details" 
          onPress={() => setSelectedSection("attendance")} 
          styles={styles}
          isActive={selectedSection === "attendance"}
        />
      </View>

      {renderSection()}

      {/* Logout */}
      <TouchableOpacity style={styles.logout} onPress={() => router.replace("/login_page")}>
        <Text style={styles.logoutText}>ðŸšª Logout</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>Â© {new Date().getFullYear()} CampusConnect â€¢ All Rights Reserved</Text>
    </ScrollView>
  );

  function renderSection() {
    switch (selectedSection) {
      case "basic":
        return <BasicInfoSection student={student} styles={styles} />;

      case "performance":
        return <AcademicMain marks={student.marks} styles={styles} />;

      case "fees":
        return <FeesSection fees={student.fees} styles={styles} />;

      case "notifications":
        return (
          <NotificationsSection
            notifications={student.notifications}
            documents={student.documents}
            styles={styles}
          />
        );

      case "attendance":
        return <AttendanceSection student={student} styles={styles} />;

      default:
        return null;
    }
  }
}

/* MENU BUTTON */
const MenuButton = ({ label, onPress, styles, isActive }) => (
  <TouchableOpacity 
    style={[styles.menuButton, isActive && styles.menuButtonActive]} 
    onPress={onPress}
    activeOpacity={0.7}
  >
    <Text style={styles.menuButtonText}>{label}</Text>
  </TouchableOpacity>
);

/* 1. BASIC INFO */
const BasicInfoSection = ({ student, styles }) => (
  <View style={styles.sectionCard}>
    <Text style={styles.sectionTitle}>ðŸ“Œ Basic Student Information</Text>
    <View style={styles.divider} />

    {Object.entries({
      "Name": student.name,
      "Class": `${student.class}`,
      "Section": student.section,
      "Father Name": student.father,
      "Aadhar": student.aadhar,
      "Date of Birth": student.dob,
      "Address": student.address,
    }).map(([k, v], i, arr) => (
      <View style={[styles.row, i === arr.length - 1 && styles.rowLast]} key={i}>
        <Text style={styles.key}>{k}</Text>
        <Text style={styles.value}>{v}</Text>
      </View>
    ))}
  </View>
);

/* 2. ACADEMIC PERFORMANCE â†’ FA1, SA1, FA2, SA2 */
const AcademicMain = ({ marks, styles }) => (
  <View style={styles.sectionCard}>
    <Text style={styles.sectionTitle}>ðŸ“˜ Academic Performance</Text>
    <View style={styles.divider} />

    {["FA1", "SA1", "FA2", "SA2"].map((exam, i) => (
      <View key={i} style={styles.examSection}>
        <Text style={styles.examHeader}>{exam} Examination</Text>

        {Object.entries(marks[exam]).map(([sub, mark], j) => (
          <View style={[styles.row, j === Object.entries(marks[exam]).length - 1 && styles.rowLast]} key={j}>
            <Text style={styles.key}>{sub}</Text>
            <Text style={[styles.value, { color: mark >= 80 ? '#27AE60' : mark >= 60 ? '#F39C12' : '#E74C3C' }]}>
              {mark}
            </Text>
          </View>
        ))}
      </View>
    ))}
  </View>
);

/* 3. FEES SECTION WITH PAYMENT LINK */
const FeesSection = ({ fees, styles }) => {
  const handlePayment = () => {
    Linking.openURL("https://paymentgateway.com/pay");
  };

  return (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>ðŸ’³ Fees & Installments</Text>
      <View style={styles.divider} />

      {Object.entries(fees).map(([inst, status], i, arr) => (
        <View style={[styles.row, i === arr.length - 1 && styles.rowLast]} key={i}>
          <Text style={styles.key}>
            {inst.charAt(0).toUpperCase() + inst.slice(1)} Installment
          </Text>

          {status === "Paid" ? (
            <Text style={styles.paidBadge}>âœ“ Paid</Text>
          ) : (
            <TouchableOpacity onPress={handlePayment}>
              <Text style={[styles.pendingBadge, { textDecorationLine: "underline" }]}>
                ðŸ’³ Pay Now
              </Text>
            </TouchableOpacity>
          )}
        </View>
      ))}
    </View>
  );
};

/* 4. NOTIFICATIONS + DOCUMENT DOWNLOAD */
const NotificationsSection = ({ notifications, documents, styles }) => (
  <View>
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>ðŸ“¢ Recent Notifications</Text>
      <View style={styles.divider} />

      {notifications.map((note, i) => (
        <Text key={i} style={styles.bullet}>
          ðŸ”” {note}
        </Text>
      ))}
    </View>

    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>ðŸ“„ Important Documents</Text>
      <View style={styles.divider} />

      {documents.map((doc, i) => (
        <TouchableOpacity key={i} onPress={() => Linking.openURL(doc.link)} style={{ marginBottom: 8 }}>
          <Text style={styles.link}>ðŸ“¥ {doc.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);

/* 5. ATTENDANCE DETAILS */
const AttendanceSection = ({ student, styles }) => {
  const percentage = ((student.presentDays / student.totalDays) * 100).toFixed(2);
  const isGood = percentage >= 75;

  return (
    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>ðŸ“Š Attendance Details</Text>
      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.key}>Present Days</Text>
        <Text style={styles.value}>{student.presentDays} days</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.key}>Total Days</Text>
        <Text style={styles.value}>{student.totalDays} days</Text>
      </View>

      <View style={[styles.row, styles.rowLast]}>
        <Text style={styles.key}>Attendance Percentage</Text>
        <Text style={[styles.value, isGood ? styles.percentageGood : styles.percentageBad]}>
          {percentage}%
        </Text>
      </View>

      <View style={{ marginTop: 16, padding: 12, backgroundColor: isGood ? '#D5F4E6' : '#FADBD8', borderRadius: 8 }}>
        <Text style={{ color: isGood ? '#27AE60' : '#E74C3C', fontWeight: '600', textAlign: 'center' }}>
          {isGood ? 'âœ“ Good Attendance' : 'âš  Low Attendance - Improve Soon'}
        </Text>
      </View>
    </View>
  );
};
``n

## app/teacher_page.jsx

`$ext
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  TextInput,
  StatusBar,
  Alert,
  SafeAreaView,
} from "react-native";
import { router } from "expo-router";
import { useAppTheme } from './ThemeContext';

const TeacherPage = () => {
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedAction, setSelectedAction] = useState(null); // "attendance" | "marks" | "notify" | "upload"
  const [attendanceState, setAttendanceState] = useState({}); // { studentName: "present"|"absent" }
  const [marksState, setMarksState] = useState({}); // { exam: { studentName: "marks" } }
  const [selectedExam, setSelectedExam] = useState("FA1");
  const [totalMarks, setTotalMarks] = useState("");
  const [notifyText, setNotifyText] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const teacherDetails = {
    name: "Dr. Naman Singh",
    status: "Class Teacher",
    standard: "9th & 10th Grade",
    bio: "Experienced Physics professor with 10+ years of teaching and research in quantum mechanics.",
    email: "naman.abc@example.com",
  };

  const { colors } = useAppTheme();
  const theme = require('./theme').default;
  
  const makeStyles = (colors, theme) => StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, padding: 16, paddingTop: 10 },
    
    // Header Card
    headerCard: { 
      backgroundColor: colors.card, 
      borderRadius: 16, 
      padding: 20, 
      marginBottom: 24, 
      elevation: 5,
      shadowColor: colors.primary,
      shadowOpacity: 0.08,
      shadowOffset: { width: 0, height: 4 },
      shadowRadius: 8,
    },
    headerTitle: { fontSize: 28, fontWeight: '800', color: colors.primary, marginBottom: 4 },
    headerSubtitle: { fontSize: 16, color: colors.muted, marginBottom: 12 },
    headerInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    headerInfoItem: { flex: 1, alignItems: 'center' },
    headerInfoLabel: { fontSize: 12, color: colors.muted, marginBottom: 4 },
    headerInfoValue: { fontSize: 16, fontWeight: '700', color: colors.primary },
    
    title: { fontSize: 20, fontWeight: '800', color: colors.primary, marginBottom: 12, marginTop: 16 },
    
    card: { 
      backgroundColor: colors.card, 
      borderRadius: 14, 
      paddingVertical: 18, 
      paddingHorizontal: 16, 
      marginBottom: 18, 
      elevation: 3,
      shadowColor: '#000',
      shadowOpacity: 0.06,
      shadowOffset: { width: 0, height: 2 },
      shadowRadius: 6,
      borderLeftWidth: 4,
      borderLeftColor: colors.primary,
    },
    cardTitle: { fontSize: 20, fontWeight: '700', color: colors.primary, marginBottom: 12 },
    infoText: { fontSize: 15, color: colors.text, marginBottom: 6, lineHeight: 22 },
    bold: { fontWeight: 'bold' },
    
    classButton: { 
      backgroundColor: colors.primary, 
      borderRadius: 10, 
      paddingVertical: 12, 
      marginVertical: 6, 
      alignItems: 'center',
      elevation: 2,
    },
    selectedClass: { backgroundColor: colors.primaryDark || colors.primary },
    classText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    
    studentButton: { 
      backgroundColor: colors.primaryDark || colors.primary, 
      borderRadius: 8, 
      paddingVertical: 10, 
      marginVertical: 4, 
      alignItems: 'center',
      elevation: 2,
    },
    studentText: { color: '#fff', fontSize: 15, fontWeight: '500' },
    
    actionButton: { 
      backgroundColor: colors.primary, 
      borderRadius: 10, 
      paddingVertical: 14, 
      alignItems: 'center', 
      marginVertical: 8,
      elevation: 3,
    },
    actionText: { color: '#fff', fontSize: 16, fontWeight: '700' },
    
    modalContainer: { padding: 20, backgroundColor: colors.background, flex: 1, justifyContent: 'center' },
    modalHeader: { fontSize: 22, fontWeight: '700', textAlign: 'center', marginBottom: 10, color: colors.text },
    sectionHeader: { fontSize: 18, fontWeight: '700', color: colors.primary, marginTop: 15, marginBottom: 8, borderBottomWidth: 2, borderBottomColor: colors.primary, paddingBottom: 6 },
    input: { 
      borderWidth: 1, 
      borderColor: colors.border, 
      borderRadius: 10, 
      paddingVertical: 10, 
      paddingHorizontal: 12, 
      fontSize: 15, 
      backgroundColor: colors.background, 
      color: colors.text,
      marginVertical: 6 
    },
    row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 10, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: colors.subtle },
    studentRowText: { fontSize: 16, color: colors.text, flex: 1 },
    toggleGroup: { flexDirection: 'row', gap: 8 },
    smallButton: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: colors.primary, marginLeft: 8, backgroundColor: '#fff' },
    smallButtonActive: { backgroundColor: colors.primary },
    smallButtonText: { color: colors.primary, fontWeight: '600' },
    examButton: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, borderColor: colors.primary, marginRight: 8, marginBottom: 6, backgroundColor: '#fff' },
    examButtonActive: { backgroundColor: colors.primaryDark },
    examButtonText: { color: colors.primary, fontWeight: '600' },
  });

  const styles = makeStyles(colors, theme);

  const classes = {
    "Class 9": ["Aryan", "Rahul", "Neha", "Kavya"],
    "Class 10": ["Rohan", "Simran", "Aditi", "Varun"],
  };

  const examOptions = ["FA1", "FA2", "Midsem", "Endsem"];

  // When a class is toggled
  const handleClassSelect = (className) => {
    if (selectedClass === className) {
      setSelectedClass(null);
      setSelectedAction(null);
      setAttendanceState({});
      setMarksState({});
      setSelectedExam("FA1");
      setTotalMarks("");
    } else {
      setSelectedClass(className);
      setSelectedAction(null);
      setAttendanceState({});
      setMarksState({});
      setSelectedExam("FA1");
      setTotalMarks("");
    }
  };

  // Choose a class action (attendance / marks / notify / upload)
  const handleActionSelect = (action) => {
    setSelectedAction(action);
    // initialize attendance or marks for the class if not already
    if (action === "attendance" && selectedClass) {
      const initial = {};
      classes[selectedClass].forEach((s) => {
        initial[s] = "absent"; // default to absent
      });
      setAttendanceState(initial);
    }
    if (action === "marks" && selectedClass) {
      setMarksState((prev) => ({
        ...prev,
        [selectedExam]: prev[selectedExam] || classes[selectedClass].reduce((acc, s) => ({ ...acc, [s]: "" }), {}),
      }));
    }
  };

  // Toggle present/absent for a student
  const toggleAttendance = (student, value) => {
    setAttendanceState((prev) => ({ ...prev, [student]: value }));
  };

  // Set mark for a student
  const setStudentMark = (student, value) => {
    setMarksState((prev) => ({
      ...prev,
      [selectedExam]: { ...(prev[selectedExam] || {}), [student]: value },
    }));
  };

  // Submit attendance
  const submitAttendance = (submitLater = false) => {
    // Here you would send `attendanceState` to backend for `selectedClass`
    if (submitLater) {
      Alert.alert("Saved", "Attendance saved locally (Submit Later).");
    } else {
      Alert.alert("Success", "Attendance submitted successfully.");
    }
    // Reset and go back to teacher page
    setSelectedAction(null);
    setSelectedClass(null);
    setAttendanceState({});
  };

  // Submit marks
  const submitMarks = () => {
    // Here you would send marksState[selectedExam] with metadata to backend
    Alert.alert("Success", `${selectedExam} marks submitted for ${selectedClass}.`);
    setSelectedAction(null);
    setSelectedClass(null);
    setMarksState({});
    setTotalMarks("");
    setSelectedExam("FA1");
  };

  // Send notification
  const sendNotification = () => {
    if (!notifyText.trim()) {
      Alert.alert("Error", "Please enter a notification message.");
      return;
    }
    // Here you would call your backend to send notification to all students in selectedClass
    Alert.alert("Notified", `Message sent to ${selectedClass}: "${notifyText.trim()}"`);
    setNotifyText("");
    setSelectedAction(null);
    setSelectedClass(null);
  };

  // Upload document placeholder
  const uploadDocument = () => {
    // Integrate expo-document-picker or other file picker here.
    // Example: import * as DocumentPicker from 'expo-document-picker';
    // const result = await DocumentPicker.getDocumentAsync(...);
    Alert.alert("Upload Document", "Integrate DocumentPicker here to upload files for the class.");
    setSelectedAction(null);
    setSelectedClass(null);
  };

  // Open student detailed modal (if needed)
  const handleStudentSelect = (student) => {
    setSelectedStudent(student);
    setModalVisible(true);
  };

  // UI for Attendance screen
  const AttendanceView = () => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{selectedClass} â€” Attendance</Text>
      <Text style={{ marginBottom: 8, color: "#555" }}>Mark each student as Present or Absent</Text>
      {classes[selectedClass].map((student) => (
        <View key={student} style={styles.row}>
          <Text style={styles.studentRowText}>{student}</Text>
          <View style={styles.toggleGroup}>
            <TouchableOpacity
              onPress={() => toggleAttendance(student, "present")}
              style={[
                styles.smallButton,
                attendanceState[student] === "present" && styles.smallButtonActive,
              ]}
            >
              <Text style={[styles.smallButtonText, attendanceState[student] === "present" && { fontWeight: "700" }]}>Present</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => toggleAttendance(student, "absent")}
              style={[
                styles.smallButton,
                attendanceState[student] === "absent" && styles.smallButtonActive,
              ]}
            >
              <Text style={[styles.smallButtonText, attendanceState[student] === "absent" && { fontWeight: "700" }]}>Absent</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 14 }}>
        <TouchableOpacity style={[styles.actionButton, { flex: 0.48 }]} onPress={() => submitAttendance(true)}>
          <Text style={styles.actionText}>Submit Later</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, { flex: 0.48 }]} onPress={() => submitAttendance(false)}>
          <Text style={styles.actionText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // UI for Marks screen
  const MarksView = () => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{selectedClass} â€” Exam Marks</Text>

      {/* Exam selector */}
      <View style={{ marginBottom: 8 }}>
        <Text style={[styles.sectionHeader, { marginBottom: 8 }]}>Select Exam & Total Marks</Text>
        <View style={{ flexDirection: "row", marginBottom: 8, flexWrap: "wrap" }}>
          {examOptions.map((ex) => (
            <TouchableOpacity
              key={ex}
              onPress={() => {
                setSelectedExam(ex);
                // ensure mark object exists
                setMarksState((prev) => ({
                  ...prev,
                  [ex]: prev[ex] || classes[selectedClass].reduce((acc, s) => ({ ...acc, [s]: "" }), {}),
                }));
              }}
              style={[styles.examButton, selectedExam === ex && styles.examButtonActive]}
            >
              <Text style={[styles.examButtonText, selectedExam === ex && { fontWeight: "700" }]}>{ex}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TextInput
          style={styles.input}
          placeholder="Total Marks (e.g. 100)"
          keyboardType="numeric"
          value={totalMarks}
          onChangeText={setTotalMarks}
        />
      </View>

      {/* Student marks list */}
      <Text style={[styles.sectionHeader, { marginTop: 10 }]}>Enter marks for each student</Text>
      {classes[selectedClass].map((student) => (
        <View key={student} style={styles.row}>
          <Text style={styles.studentRowText}>{student}</Text>
          <TextInput
            style={[styles.input, { width: 110, marginVertical: 0 }]}
            placeholder="Marks"
            keyboardType="numeric"
            value={(marksState[selectedExam] && marksState[selectedExam][student]) || ""}
            onChangeText={(text) => setStudentMark(student, text)}
          />
        </View>
      ))}

      <View style={{ marginTop: 12 }}>
        <TouchableOpacity style={styles.actionButton} onPress={submitMarks}>
          <Text style={styles.actionText}>Submit Marks</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // UI for Notify screen
  const NotifyView = () => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{selectedClass} â€” Notify Students</Text>
      <Text style={{ color: "#555", marginBottom: 8 }}>Write a message to send to all students in this class</Text>
      <TextInput
        style={[styles.input, { height: 120, textAlignVertical: "top" }]}
        placeholder="Type notification here..."
        multiline
        value={notifyText}
        onChangeText={setNotifyText}
      />
      <TouchableOpacity style={styles.actionButton} onPress={sendNotification}>
        <Text style={styles.actionText}>Send Notification</Text>
      </TouchableOpacity>
    </View>
  );

  // UI for Upload screen
  const UploadView = () => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{selectedClass} â€” Upload Document</Text>
      <Text style={{ color: "#555", marginBottom: 8 }}>
        Upload a document that will be available to all students in this class.
      </Text>
      <TouchableOpacity style={styles.actionButton} onPress={uploadDocument}>
        <Text style={styles.actionText}>Choose File & Upload</Text>
      </TouchableOpacity>
      <Text style={{ color: "#999", marginTop: 8, fontSize: 13 }}>
        (Tip: integrate expo-document-picker or react-native-document-picker and then call your upload API.)
      </Text>
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />

      {/* Header Card with Quick Info */}
      <View style={styles.headerCard}>
        <Text style={styles.headerTitle}>{teacherDetails.name}</Text>
        <Text style={styles.headerSubtitle}>{teacherDetails.status}</Text>
        <View style={styles.headerInfo}>
          <View style={styles.headerInfoItem}>
            <Text style={styles.headerInfoLabel}>Subject</Text>
            <Text style={styles.headerInfoValue}>Physics</Text>
          </View>
          <View style={styles.headerInfoItem}>
            <Text style={styles.headerInfoLabel}>Classes</Text>
            <Text style={styles.headerInfoValue}>2</Text>
          </View>
          <View style={styles.headerInfoItem}>
            <Text style={styles.headerInfoLabel}>Experience</Text>
            <Text style={styles.headerInfoValue}>10+ Years</Text>
          </View>
        </View>
      </View>

      <Text style={styles.title}>Management Tools</Text>

      {/* Teacher Info Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>ðŸ“‹ Teacher Details</Text>
        <Text style={styles.infoText}>
          <Text style={styles.bold}>Name:</Text> {teacherDetails.name}
        </Text>
        <Text style={styles.infoText}>
          <Text style={styles.bold}>Status:</Text> {teacherDetails.status}
        </Text>
        <Text style={styles.infoText}>
          <Text style={styles.bold}>Standard:</Text> {teacherDetails.standard}
        </Text>
        <Text style={styles.infoText}>
          <Text style={styles.bold}>Bio:</Text> {teacherDetails.bio}
        </Text>
        <Text style={styles.infoText}>
          <Text style={styles.bold}>Email:</Text> {teacherDetails.email}
        </Text>
      </View>

      {/* Class Selector */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>ðŸ“š Select Class</Text>
        {Object.keys(classes).map((className) => (
          <TouchableOpacity
            key={className}
            style={[
              styles.classButton,
              selectedClass === className && styles.selectedClass,
            ]}
            onPress={() => handleClassSelect(className)}
          >
            <Text style={styles.classText}>{className}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Class Actions (shown when a class is selected) */}
      {selectedClass && (
        <>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{selectedClass} â€” Actions</Text>
            {[
              { key: "attendance", label: "Attendance" },
              { key: "marks", label: "Exam Marks" },
              { key: "notify", label: "Notify" },
              { key: "upload", label: "Upload Document" },
            ].map((action) => (
              <TouchableOpacity
                key={action.key}
                style={[
                  styles.actionButton,
                  selectedAction === action.key && { backgroundColor: colors.primaryDark },
                ]}
                onPress={() => handleActionSelect(action.key)}
              >
                <Text style={styles.actionText}>{action.label}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.danger, marginTop: 10 }]}
              onPress={() => {
                setSelectedClass(null);
                setSelectedAction(null);
              }}
            >
              <Text style={styles.actionText}>Close Class</Text>
            </TouchableOpacity>
          </View>

          {/* Action Details */}
          {selectedAction === "attendance" && <AttendanceView />}
          {selectedAction === "marks" && <MarksView />}
          {selectedAction === "notify" && <NotifyView />}
          {selectedAction === "upload" && <UploadView />}

          {/* Student quick list (optional) */}
          {!selectedAction && (
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>{selectedClass} â€” Students</Text>
                    {classes[selectedClass].map((student) => (
                      <TouchableOpacity
                        key={student}
                        style={styles.studentButton}
                        onPress={() => handleStudentSelect(student)}
                      >
                        <Text style={styles.studentText}>{student}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
          )}
        </>
      )}

      {/* Logout */}
      <TouchableOpacity
        style={[styles.actionButton, { backgroundColor: colors.danger }]}
        onPress={() => router.replace("/login_page")}
      >
        <Text style={styles.actionText}>Logout</Text>
      </TouchableOpacity>

      {/* Optional modal for student details */}
      <Modal visible={modalVisible} animationType="slide" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalHeader}>{selectedStudent}</Text>
          <Text style={{ marginBottom: 12, color: colors.muted }}>Student details and quick actions can go here.</Text>
          <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.primary }]} onPress={() => setModalVisible(false)}>
            <Text style={styles.actionText}>Close</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </ScrollView>
  );
};

export default TeacherPage;
``n

## app/theme.js

`$ext
const theme = {
  colors: {
    primary: '#0B3D91',
    primaryDark: '#0E7CCC',
    accent: '#0E7CCC',
    background: '#F6F9FC',
    card: '#FFFFFF',
    text: '#09203F',
    muted: '#556877',
    border: '#E6EDF6',
    danger: '#E04B4B',
    subtle: '#FBFDFF',
  },
  radii: {
    sm: 8,
    md: 12,
    lg: 16,
  },
  spacing: {
    xs: 6,
    sm: 10,
    md: 14,
    lg: 20,
  },
};

export default theme;
``n

## app/components/DashboardStats.jsx

`$ext
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '../ThemeContext';

const DashboardStats = () => {
  const { colors } = useAppTheme();

  const stats = [
    { label: "Today's Attendance", value: '95%', icon: 'ðŸ“Š' },
    { label: 'Staff Absent', value: '3', icon: 'ðŸ‘¥' },
    { label: 'Fees Collected', value: 'â‚¹5,000', icon: 'ðŸ’°' },
    { label: 'Pending Leaves', value: '4', icon: 'ðŸ“‹' },
  ];

  const styles = StyleSheet.create({
    container: {
      marginBottom: 20,
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    card: {
      width: '48%',
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
      elevation: 3,
      shadowColor: colors.text,
      shadowOpacity: 0.1,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 2 },
    },
    icon: {
      fontSize: 28,
      marginBottom: 8,
    },
    label: {
      fontSize: 13,
      color: colors.muted,
      marginBottom: 6,
    },
    value: {
      fontSize: 24,
      fontWeight: '800',
      color: colors.primary,
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {stats.map((stat, idx) => (
          <View key={idx} style={styles.card}>
            <Text style={styles.icon}>{stat.icon}</Text>
            <Text style={styles.label}>{stat.label}</Text>
            <Text style={styles.value}>{stat.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default DashboardStats;
``n

## app/components/LeaveApprovalList.jsx

`$ext
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../ThemeContext';

const LeaveApprovalList = () => {
  const { colors } = useAppTheme();
  const [leaves, setLeaves] = useState([
    { id: 1, name: 'Rajesh Kumar', date: '2025-12-05 to 2025-12-10', reason: 'Medical Leave' },
    { id: 2, name: 'Priya Singh', date: '2025-12-08 to 2025-12-09', reason: 'Personal Work' },
    { id: 3, name: 'Amit Patel', date: '2025-12-12 to 2025-12-15', reason: 'Family Emergency' },
  ]);

  const handleDecision = (id, status) => {
    const leave = leaves.find(l => l.id === id);
    console.log(`Leave ${status}:`, leave);
    setLeaves(leaves.filter(l => l.id !== id));
    Alert.alert('Success', `Leave request ${status} for ${leave.name}`);
  };

  const styles = StyleSheet.create({
    container: {
      marginBottom: 20,
    },
    title: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 12,
    },
    card: {
      backgroundColor: colors.card,
      padding: 14,
      borderRadius: 10,
      marginBottom: 10,
      elevation: 2,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8,
    },
    name: {
      fontSize: 15,
      fontWeight: '700',
      color: colors.text,
    },
    date: {
      fontSize: 13,
      color: colors.muted,
      marginTop: 4,
    },
    reason: {
      fontSize: 13,
      color: colors.muted,
      marginTop: 2,
    },
    actions: {
      flexDirection: 'row',
      gap: 8,
    },
    approveBtn: {
      backgroundColor: colors.success,
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 6,
    },
    rejectBtn: {
      backgroundColor: colors.danger,
      paddingVertical: 8,
      paddingHorizontal: 12,
      borderRadius: 6,
    },
    btnText: {
      color: '#fff',
      fontSize: 12,
      fontWeight: '700',
    },
    emptyText: {
      textAlign: 'center',
      color: colors.muted,
      padding: 20,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ðŸ“„ Leave Approvals</Text>
      {leaves.length === 0 ? (
        <Text style={styles.emptyText}>No pending leave requests</Text>
      ) : (
        leaves.map(leave => (
          <View key={leave.id} style={styles.card}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{leave.name}</Text>
                <Text style={styles.date}>{leave.date}</Text>
                <Text style={styles.reason}>Reason: {leave.reason}</Text>
              </View>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.approveBtn}
                onPress={() => handleDecision(leave.id, 'Approved')}
              >
                <Text style={styles.btnText}>Approve</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.rejectBtn}
                onPress={() => handleDecision(leave.id, 'Rejected')}
              >
                <Text style={styles.btnText}>Reject</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </View>
  );
};

export default LeaveApprovalList;
``n

## app/components/SendCircular.jsx

`$ext
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ScrollView } from 'react-native';
import { useAppTheme } from '../ThemeContext';

const SendCircular = () => {
  const { colors } = useAppTheme();
  const [title, setTitle] = useState('');
  const [audience, setAudience] = useState('All');
  const [message, setMessage] = useState('');
  const [showAudience, setShowAudience] = useState(false);

  const audiences = ['All', 'Parents', 'Teachers'];

  const handleSend = () => {
    if (!message.trim()) {
      Alert.alert('Validation', 'Please enter a message');
      return;
    }
    Alert.alert('Success', `Circular Sent to ${audience}`);
    setTitle('');
    setMessage('');
    setAudience('All');
  };

  const styles = StyleSheet.create({
    container: {
      marginBottom: 20,
    },
    title: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 12,
    },
    card: {
      backgroundColor: colors.card,
      padding: 14,
      borderRadius: 10,
    },
    input: {
      backgroundColor: colors.subtle,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 10,
      fontSize: 14,
      color: colors.text,
      marginBottom: 10,
    },
    label: {
      fontSize: 13,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 6,
    },
    dropdown: {
      backgroundColor: colors.subtle,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 10,
      marginBottom: 10,
    },
    dropdownText: {
      fontSize: 14,
      color: colors.text,
      fontWeight: '500',
    },
    option: {
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    optionText: {
      color: colors.text,
      fontSize: 14,
    },
    messageInput: {
      height: 100,
      textAlignVertical: 'top',
    },
    button: {
      backgroundColor: colors.primary,
      paddingVertical: 12,
      borderRadius: 8,
      alignItems: 'center',
      marginTop: 10,
    },
    buttonDisabled: {
      opacity: 0.5,
    },
    buttonText: {
      color: '#fff',
      fontWeight: '700',
      fontSize: 14,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ðŸ“¢ Broadcast Circular</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter title"
          placeholderTextColor={colors.muted}
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Audience</Text>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() => setShowAudience(!showAudience)}
        >
          <Text style={styles.dropdownText}>{audience}</Text>
        </TouchableOpacity>

        {showAudience && (
          <View style={{ marginBottom: 10, backgroundColor: colors.subtle, borderRadius: 8, overflow: 'hidden' }}>
            {audiences.map((opt, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.option}
                onPress={() => {
                  setAudience(opt);
                  setShowAudience(false);
                }}
              >
                <Text style={styles.optionText}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <Text style={styles.label}>Message</Text>
        <TextInput
          style={[styles.input, styles.messageInput]}
          placeholder="Enter message"
          placeholderTextColor={colors.muted}
          value={message}
          onChangeText={setMessage}
          multiline
        />

        <TouchableOpacity
          style={[styles.button, !message.trim() && styles.buttonDisabled]}
          onPress={handleSend}
          disabled={!message.trim()}
        >
          <Text style={styles.buttonText}>Send Notification</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SendCircular;
``n

## app/components/StudentLookup.jsx

`$ext
import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '../ThemeContext';

const StudentLookup = () => {
  const { colors } = useAppTheme();
  const [search, setSearch] = useState('');

  const mockStudents = [
    { id: '001', name: 'Aryan Kumar', class: '9A' },
    { id: '002', name: 'Neha Sharma', class: '9B' },
    { id: '003', name: 'Rohan Singh', class: '10A' },
    { id: '004', name: 'Priya Verma', class: '10A' },
    { id: '005', name: 'Amit Patel', class: '9C' },
  ];

  const results = useMemo(() => {
    if (!search.trim()) return [];
    return mockStudents.filter(s =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.id.includes(search)
    );
  }, [search]);

  const handleCallParent = (student) => {
    alert(`Calling parent of ${student.name}`);
  };

  const styles = StyleSheet.create({
    container: {
      marginBottom: 20,
    },
    title: {
      fontSize: 16,
      fontWeight: '700',
      color: colors.text,
      marginBottom: 12,
    },
    searchBar: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 10,
      paddingHorizontal: 12,
      paddingVertical: 10,
      fontSize: 14,
      color: colors.text,
      marginBottom: 12,
    },
    resultItem: {
      backgroundColor: colors.card,
      padding: 12,
      borderRadius: 8,
      marginBottom: 8,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    resultText: {
      flex: 1,
    },
    studentName: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.text,
    },
    classSection: {
      fontSize: 12,
      color: colors.muted,
      marginTop: 4,
    },
    callButton: {
      padding: 8,
    },
    emptyText: {
      textAlign: 'center',
      color: colors.muted,
      fontSize: 13,
      paddingVertical: 20,
    },
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ðŸ” Student Lookup</Text>
      <TextInput
        style={styles.searchBar}
        placeholder="Enter Student Name or ID"
        placeholderTextColor={colors.muted}
        value={search}
        onChangeText={setSearch}
      />
      {results.length === 0 && search.trim() ? (
        <Text style={styles.emptyText}>No students found</Text>
      ) : (
        results.map(student => (
          <View key={student.id} style={styles.resultItem}>
            <View style={styles.resultText}>
              <Text style={styles.studentName}>{student.name}</Text>
              <Text style={styles.classSection}>ID: {student.id} | {student.class}</Text>
            </View>
            <TouchableOpacity
              style={styles.callButton}
              onPress={() => handleCallParent(student)}
            >
              <Ionicons name="call" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        ))
      )}
    </View>
  );
};

export default StudentLookup;
``n
