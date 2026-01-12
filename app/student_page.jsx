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
          label="📌 Basic Student Info" 
          onPress={() => setSelectedSection("basic")} 
          styles={styles}
          isActive={selectedSection === "basic"}
        />
        <MenuButton 
          label="📘 Academic Performance" 
          onPress={() => setSelectedSection("performance")} 
          styles={styles}
          isActive={selectedSection === "performance"}
        />
        <MenuButton 
          label="💳 Fees & Installments" 
          onPress={() => setSelectedSection("fees")} 
          styles={styles}
          isActive={selectedSection === "fees"}
        />
        <MenuButton 
          label="📢 Notifications & Documents" 
          onPress={() => setSelectedSection("notifications")} 
          styles={styles}
          isActive={selectedSection === "notifications"}
        />
        <MenuButton 
          label="📊 Attendance Details" 
          onPress={() => setSelectedSection("attendance")} 
          styles={styles}
          isActive={selectedSection === "attendance"}
        />
      </View>

      {renderSection()}

      {/* Logout */}
      <TouchableOpacity style={styles.logout} onPress={() => router.replace("/login_page")}>
        <Text style={styles.logoutText}>🚪 Logout</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>© {new Date().getFullYear()} CampusConnect • All Rights Reserved</Text>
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
    <Text style={styles.sectionTitle}>📌 Basic Student Information</Text>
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

/* 2. ACADEMIC PERFORMANCE → FA1, SA1, FA2, SA2 */
const AcademicMain = ({ marks, styles }) => (
  <View style={styles.sectionCard}>
    <Text style={styles.sectionTitle}>📘 Academic Performance</Text>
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
      <Text style={styles.sectionTitle}>💳 Fees & Installments</Text>
      <View style={styles.divider} />

      {Object.entries(fees).map(([inst, status], i, arr) => (
        <View style={[styles.row, i === arr.length - 1 && styles.rowLast]} key={i}>
          <Text style={styles.key}>
            {inst.charAt(0).toUpperCase() + inst.slice(1)} Installment
          </Text>

          {status === "Paid" ? (
            <Text style={styles.paidBadge}>✓ Paid</Text>
          ) : (
            <TouchableOpacity onPress={handlePayment}>
              <Text style={[styles.pendingBadge, { textDecorationLine: "underline" }]}>
                💳 Pay Now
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
      <Text style={styles.sectionTitle}>📢 Recent Notifications</Text>
      <View style={styles.divider} />

      {notifications.map((note, i) => (
        <Text key={i} style={styles.bullet}>
          🔔 {note}
        </Text>
      ))}
    </View>

    <View style={styles.sectionCard}>
      <Text style={styles.sectionTitle}>📄 Important Documents</Text>
      <View style={styles.divider} />

      {documents.map((doc, i) => (
        <TouchableOpacity key={i} onPress={() => Linking.openURL(doc.link)} style={{ marginBottom: 8 }}>
          <Text style={styles.link}>📥 {doc.name}</Text>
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
      <Text style={styles.sectionTitle}>📊 Attendance Details</Text>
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
          {isGood ? '✓ Good Attendance' : '⚠ Low Attendance - Improve Soon'}
        </Text>
      </View>
    </View>
  );
};
