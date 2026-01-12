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
      Alert.alert('❌ Login Failed', 'Invalid password.');
      return;
    }
    if (selectedRole === 'student' && username === 'sanskar') {
      Alert.alert('✅ Login Successful', `Welcome Student: ${username}`);
      router.replace('/student_page');
    } else if (selectedRole === 'faculty' && username === 'teacher') {
      Alert.alert('✅ Login Successful', 'Welcome Teacher!');
      router.replace('/teacher_page');
    } else if (selectedRole === 'faculty' && username === 'accountant') {
      Alert.alert('✅ Login Successful', 'Welcome Accountant!');
      router.replace('/accountant_page');
    } else if (selectedRole === 'faculty' && username === 'principal') {
      Alert.alert('✅ Login Successful', 'Welcome Principal!');
      router.replace('/principal_page');
    } else {
      Alert.alert('❌ Login Failed', 'Invalid username for selected role.');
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
          <Text style={styles.header}>Welcome 👋</Text>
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
            <Text style={styles.linkText}>← Back to Home</Text>
          </TouchableOpacity>

          {/* Footer */}
          <Text style={styles.footerText}>
            © {new Date().getFullYear()} InstaSchool. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};


export default Login;
