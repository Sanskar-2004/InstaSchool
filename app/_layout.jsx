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
