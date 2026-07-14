import { Feather, Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

type CaptureResult = {
  id: number;
  text: string;
  category: 'Task' | 'Shopping' | 'Calendar' | 'Note';
};

export default function SmartCaptureCard() {
  // # Brain dump input
  const [captureText, setCaptureText] = useState('');

  // # Sorted results
  const [results, setResults] = useState<CaptureResult[]>([]);

  // # Popup state
  const [modalVisible, setModalVisible] = useState(false);

  // # Simple rule-based sorting for V1
  const sortCaptureText = () => {
    if (!captureText.trim()) return;

    const parts = captureText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const sortedItems: CaptureResult[] = parts.map((item) => {
      const lower = item.toLowerCase();

      if (
        lower.includes('buy') ||
        lower.includes('need') ||
        lower.includes('grocery') ||
        lower.includes('eggs') ||
        lower.includes('milk')
      ) {
        return {
          id: Date.now() + Math.random(),
          text: item,
          category: 'Shopping',
        };
      }

      if (
        lower.includes('appointment') ||
        lower.includes('practice') ||
        lower.includes('meeting') ||
        lower.includes('friday') ||
        lower.includes('thursday') ||
        lower.includes('tomorrow')
      ) {
        return {
          id: Date.now() + Math.random(),
          text: item,
          category: 'Calendar',
        };
      }

      if (
        lower.includes('call') ||
        lower.includes('remind') ||
        lower.includes('finish') ||
        lower.includes('study')
      ) {
        return {
          id: Date.now() + Math.random(),
          text: item,
          category: 'Task',
        };
      }

      return {
        id: Date.now() + Math.random(),
        text: item,
        category: 'Note',
      };
    });

    setResults(sortedItems);
  };

  // # Reset capture
  const clearCapture = () => {
    setCaptureText('');
    setResults([]);
  };

  return (
    <View style={[styles.card, styles.smartCard]}>
      {/* # Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.sectionLabel}>SMART CAPTURE</Text>
          <Text style={styles.cardTitle}>Brain Dump</Text>
        </View>

        <View style={styles.iconCircle}>
          <Ionicons name="sparkles-outline" size={20} color="#715A4A" />
        </View>
      </View>

      {/* # Description */}
      <Text style={styles.description}>
        Type messy thoughts and HomeBoard will organize them into tasks,
        shopping, calendar, or notes.
      </Text>

      {/* # Open capture button */}
      <TouchableOpacity
        style={styles.pillButton}
        activeOpacity={0.85}
        onPress={() => setModalVisible(true)}
      >
        <Feather name="edit-3" size={15} color="#715A4A" />
        <Text style={styles.pillButtonText}>Start Brain Dump</Text>
      </TouchableOpacity>

      {/* # Preview results */}
      {results.length > 0 ? (
        <View style={styles.resultsPreview}>
          <Text style={styles.previewLabel}>LATEST SORT</Text>

          {results.slice(0, 3).map((item) => (
            <View key={item.id} style={styles.resultRow}>
              <Text style={styles.categoryPill}>{item.category}</Text>
              <Text style={styles.resultText}>{item.text}</Text>
            </View>
          ))}
        </View>
      ) : null}

      {/* # Smart capture popup */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Brain Dump</Text>

            <Text style={styles.modalSubtitle}>
              Example: “call insurance, buy eggs, Kayla practice Thursday”
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Type everything on your mind..."
              placeholderTextColor="#B29B8C"
              value={captureText}
              onChangeText={setCaptureText}
              multiline
            />

            {results.length > 0 ? (
              <View style={styles.resultsBox}>
                <Text style={styles.previewLabel}>SORTED RESULTS</Text>

                {results.map((item) => (
                  <View key={item.id} style={styles.resultRow}>
                    <Text style={styles.categoryPill}>{item.category}</Text>
                    <Text style={styles.resultText}>{item.text}</Text>
                  </View>
                ))}
              </View>
            ) : null}

            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={styles.cancelButton}
                activeOpacity={0.85}
                onPress={() => {
                  clearCapture();
                  setModalVisible(false);
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryButton}
                activeOpacity={0.85}
                onPress={clearCapture}
              >
                <Text style={styles.secondaryButtonText}>Clear</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.addButton}
                activeOpacity={0.85}
                onPress={sortCaptureText}
              >
                <Text style={styles.addButtonText}>Sort</Text>
              </TouchableOpacity>
            </View>

            {results.length > 0 ? (
              <TouchableOpacity
                style={styles.confirmButton}
                activeOpacity={0.85}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.confirmButtonText}>Looks Good</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  // # Shared card
  card: {
    backgroundColor: '#FCF8F3',
    borderRadius: 28,
    shadowColor: '#A68B79',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },

  smartCard: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 14,
  },

  // # Header
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: '#9B8575',
    marginBottom: 6,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#715A4A',
  },

  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F3E8DE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  description: {
    fontSize: 13,
    lineHeight: 19,
    color: '#7B6456',
    marginBottom: 14,
  },

  // # Button
  pillButton: {
    backgroundColor: '#F1E7DD',
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },

  pillButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#715A4A',
  },

  // # Preview results
  resultsPreview: {
    marginTop: 14,
    backgroundColor: '#F5EEE7',
    borderRadius: 20,
    padding: 12,
    gap: 8,
  },

  previewLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: '#9B8575',
    marginBottom: 4,
  },

  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  categoryPill: {
    fontSize: 10,
    fontWeight: '700',
    color: '#715A4A',
    backgroundColor: '#E8D9C8',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    overflow: 'hidden',
  },

  resultText: {
    flex: 1,
    fontSize: 12,
    color: '#715A4A',
  },

  // # Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(61, 45, 34, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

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
    fontSize: 20,
    fontWeight: '700',
    color: '#715A4A',
    marginBottom: 6,
  },

  modalSubtitle: {
    fontSize: 12,
    lineHeight: 18,
    color: '#9B8575',
    marginBottom: 14,
  },

  input: {
    minHeight: 110,
    backgroundColor: '#F5EEE7',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#715A4A',
    marginBottom: 16,
    textAlignVertical: 'top',
  },

  resultsBox: {
    backgroundColor: '#F5EEE7',
    borderRadius: 18,
    padding: 12,
    marginBottom: 16,
    gap: 8,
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

  secondaryButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#F5EEE7',
  },

  secondaryButtonText: {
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

  confirmButton: {
    marginTop: 12,
    backgroundColor: '#BFC9AE',
    borderRadius: 999,
    paddingVertical: 11,
    alignItems: 'center',
  },

  confirmButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});