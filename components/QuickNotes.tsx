import { MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

type Note = {
  id: number;
  text: string;
};

export default function QuickNotesCard() {
  // # Quick notes state
  const [notes, setNotes] = useState<Note[]>([
    {
      id: 1,
      text: 'Pick up dry cleaning, send project email, and call mom tonight.',
    },
  ]);

  // # Add note popup state
  const [modalVisible, setModalVisible] = useState(false);

  // # Text typed into the note input
  const [newNote, setNewNote] = useState('');

  // # Latest note shown on the Home screen card
  const latestNote = notes[notes.length - 1];

  // # Add new note
  const addNote = () => {
    if (!newNote.trim()) return;

    const noteToAdd: Note = {
      id: Date.now(),
      text: newNote.trim(),
    };

    setNotes([...notes, noteToAdd]);
    setNewNote('');
    setModalVisible(false);
  };

  return (
    <View style={[styles.card, styles.halfCard]}>
      {/* # Quick note header */}
      <Text style={styles.sectionLabel}>QUICK NOTE</Text>

      {/* # Note icon */}
      <View style={styles.noteIllustrationWrap}>
        <MaterialCommunityIcons
          name="note-text-outline"
          size={36}
          color="#A68B79"
        />
      </View>

      {/* # Latest note preview */}
      <Text style={styles.notePreview}>
        {latestNote ? latestNote.text : 'No notes yet.'}
      </Text>

      {/* # Add note button */}
      <TouchableOpacity
        style={styles.pillButton}
        activeOpacity={0.85}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.pillButtonText}>+ Add New</Text>
      </TouchableOpacity>

      {/* # Add note popup */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Add Quick Note</Text>

            <TextInput
              style={styles.input}
              placeholder="Write a quick note..."
              placeholderTextColor="#B29B8C"
              value={newNote}
              onChangeText={setNewNote}
              multiline
            />

            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={styles.cancelButton}
                activeOpacity={0.85}
                onPress={() => {
                  setNewNote('');
                  setModalVisible(false);
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.addButton}
                activeOpacity={0.85}
                onPress={addNote}
              >
                <Text style={styles.addButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  // # Shared card style
  card: {
    backgroundColor: '#FCF8F3',
    borderRadius: 28,
    shadowColor: '#A68B79',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },

  halfCard: {
    flex: 1,
    minHeight: 218,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },

  // # Section label
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: '#9B8575',
  },

  // # Note preview
  noteIllustrationWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
  },

  notePreview: {
    fontSize: 12,
    lineHeight: 18,
    color: '#7B6456',
    marginBottom: 18,
  },

  // # Button
  pillButton: {
    marginTop: 'auto',
    backgroundColor: '#F1E7DD',
    borderRadius: 999,
    paddingVertical: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pillButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#715A4A',
  },

  // # Popup background
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(61, 45, 34, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  // # Popup card
  modalCard: {
    width: '100%',
    backgroundColor: '#FCF8F3',
    borderRadius: 28,
    padding: 20,
    shadowColor: '#7E6554',
    shadowOpacity: 0.15,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#715A4A',
    marginBottom: 14,
  },

  input: {
    minHeight: 90,
    backgroundColor: '#F5EEE7',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#715A4A',
    marginBottom: 16,
    textAlignVertical: 'top',
  },

  modalButtonRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },

  cancelButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#F1E7DD',
  },

  cancelButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#715A4A',
  },

  addButton: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#715A4A',
  },

  addButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
