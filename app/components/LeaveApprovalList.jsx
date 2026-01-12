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
      <Text style={styles.title}>📄 Leave Approvals</Text>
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
