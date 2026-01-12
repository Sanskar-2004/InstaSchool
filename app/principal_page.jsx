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
        <Text style={styles.logoutText}>🚪 Logout</Text>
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
        <Text style={styles.backText}>← Back to Dashboard</Text>
      </TouchableOpacity>
    </View>
  );

  const TeacherDetails = ({ teacher }) => (
    <View style={styles.screenContainer}>
      <Text style={styles.screenTitle}>{teacher.name}</Text>
      <Text style={styles.detailText}>Subject: {teacher.subject}</Text>
      <Text style={styles.detailText}>Salary: ₹{teacher.salary}</Text>
      <TouchableOpacity style={styles.backButton} onPress={() => setScreen('TeacherManagement')}>
        <Text style={styles.backText}>← Back to Teachers</Text>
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
        <Text style={styles.backText}>← Back to Dashboard</Text>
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
        <Text style={styles.backText}>← Back to Students</Text>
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
            <Text style={styles.cardSubtitle}>₹{item.salary}</Text>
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
        <Text style={styles.backText}>← Back to Dashboard</Text>
      </TouchableOpacity>
    </View>
  );

  return renderScreen();
}

export default PrincipalDashboard;
