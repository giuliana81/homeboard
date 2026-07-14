import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { addNote } from './data/notes';

export default function QuickNoteScreen() {
  const [note, setNote] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Quick Note</Text>

        <View style={{ width: 40 }} />
      </View>

      {/* Input Card */}
      <View style={styles.card}>
        <Text style={styles.label}>What do you want to remember?</Text>

        <TextInput
          style={styles.input}
          placeholder="Type your note here..."
          placeholderTextColor="#8A7E73"
          multiline
          value={note}
          onChangeText={setNote}
        />
      </View>

      {/* Save Button */}
      <TouchableOpacity
        style={styles.saveButton}
        onPress={() => {
          addNote(note);
          setNote('');
          router.back();
        }}
      >
        <Text style={styles.saveButtonText}>Save Note</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F6F2',
    paddingTop: 16,
    paddingHorizontal: 20,
  },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 28,
  },

  backText: {
    fontSize: 16,
    color: '#3A312A',
    fontWeight: '600',
  },

  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#241E19',
    letterSpacing: 0.4,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
    marginBottom: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E261F',
    marginBottom: 12,
  },

  input: {
    minHeight: 180,
    fontSize: 16,
    color: '#3A312A',
    textAlignVertical: 'top',
  },

  saveButton: {
    backgroundColor: '#E3D3BE',
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  saveButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3A312A',
    letterSpacing: 0.2,
  },
});