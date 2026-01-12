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
      <Text style={styles.title}>🔍 Student Lookup</Text>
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
