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
      <Text style={styles.title}>📢 Broadcast Circular</Text>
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
