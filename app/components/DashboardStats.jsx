import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useAppTheme } from '../ThemeContext';

const DashboardStats = () => {
  const { colors } = useAppTheme();

  const stats = [
    { label: "Today's Attendance", value: '95%', icon: '📊' },
    { label: 'Staff Absent', value: '3', icon: '👥' },
    { label: 'Fees Collected', value: '₹5,000', icon: '💰' },
    { label: 'Pending Leaves', value: '4', icon: '📋' },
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
