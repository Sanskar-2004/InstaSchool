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

// Styles factory — creates styles using runtime `colors`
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

// Student Details Modal — receives `styles` from parent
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
        <Text style={styles.modalTitle}>🎓 Student Details</Text>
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
            <Text style={styles.headerInfoValue}>₹50K</Text>
          </View>
          <View style={styles.headerInfoItem}>
            <Text style={styles.headerInfoLabel}>Collected</Text>
            <Text style={styles.headerInfoValue}>₹100K</Text>
          </View>
        </View>
      </View>

      <Text style={styles.header}>🔍 Search Student Records</Text>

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


