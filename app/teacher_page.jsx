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
      <Text style={styles.cardTitle}>{selectedClass} — Attendance</Text>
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
      <Text style={styles.cardTitle}>{selectedClass} — Exam Marks</Text>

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
      <Text style={styles.cardTitle}>{selectedClass} — Notify Students</Text>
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
      <Text style={styles.cardTitle}>{selectedClass} — Upload Document</Text>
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
        <Text style={styles.cardTitle}>📋 Teacher Details</Text>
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
        <Text style={styles.cardTitle}>📚 Select Class</Text>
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
            <Text style={styles.cardTitle}>{selectedClass} — Actions</Text>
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
                    <Text style={styles.cardTitle}>{selectedClass} — Students</Text>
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
