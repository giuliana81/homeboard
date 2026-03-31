import { addNote } from '../data/notes';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const [savedNotes, setSavedNotes] = useState<string[]>([]);

  useFocusEffect(
    React.useCallback(() => {
      setSavedNotes(getNotes());
    }, [])
  );
  
  return (
    <SafeAreaView style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>

        <Text style={styles.title}>HomeBoard</Text>

        <View style={styles.topBarSpacer} />
      </View>

      {/* Top Action Buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Add Reminder</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => router.push('/quick-note')}
          <Text style={styles.actionButtonText}>Quick Note</Text>
        </TouchableOpacity>
      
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
      
      </View>

      {/* Main Dashboard Grid */}
      <View style={styles.gridRow}>
        {/* Today */}
        <View style={[styles.card, styles.halfCard, styles.todayCard]}>
          <Text style={styles.cardTitle}>Today</Text>
          <View style={styles.cardDivider} />
         {savedNotes.length === 0 ? (
            <Text style={styles.listItem}>• No notes yet</Text>
          ) : (
            savedNotes.slice(0, 3).map((item, index) => (
              <Text key={index} style={styles.listItem}>
                • {item}
              </Text>
            ))
          )}
        </View>

        {/* Calendar */}
        <View style={[styles.card, styles.halfCard, styles.noRightMargin]}>
          <Text style={styles.cardTitle}>Calendar</Text>
          <View style={styles.cardDivider} />

          <View style={styles.calendarBox}>
            <View style={styles.calendarRow}>
              <Text style={styles.calendarDay}>S</Text>
              <Text style={styles.calendarDay}>M</Text>
              <Text style={styles.calendarDay}>T</Text>
              <Text style={styles.calendarDay}>W</Text>
              <Text style={styles.calendarDay}>T</Text>
              <Text style={styles.calendarDay}>F</Text>
              <Text style={styles.calendarDay}>S</Text>
            </View>

            <View style={styles.calendarRow}>
              <Text style={styles.calendarDate}>1</Text>
              <Text style={styles.calendarDate}>2</Text>
              <Text style={styles.calendarDate}>3</Text>
              <Text style={styles.calendarDate}>4</Text>
              <Text style={styles.calendarDate}>5</Text>
              <Text style={styles.calendarDate}>6</Text>
              <Text style={styles.calendarDate}>7</Text>
            </View>

            <View style={styles.calendarRow}>
              <Text style={styles.calendarDate}>8</Text>
              <Text style={styles.calendarDate}>9</Text>
              <Text style={styles.calendarDate}>10</Text>
              <Text style={styles.calendarDate}>11</Text>
              <Text style={styles.calendarDate}>12</Text>
              <Text style={styles.calendarDate}>13</Text>
              <Text style={styles.calendarDate}>14</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.gridRow}>
        {/* This Week */}
        <View style={[styles.card, styles.halfCard]}>
          <Text style={styles.cardTitle}>This Week</Text>
          <View style={styles.cardDivider} />

          <View style={styles.weekBars}>
            <View style={styles.weekColumn}>
              <View style={[styles.weekBar, { height: 90 }]} />
              <Text style={styles.weekLabel}>Mon</Text>
            </View>

            <View style={styles.weekColumn}>
              <View style={[styles.weekBar, { height: 70 }]} />
              <Text style={styles.weekLabel}>Tue</Text>
            </View>

            <View style={styles.weekColumn}>
              <View style={[styles.weekBar, { height: 100 }]} />
              <Text style={styles.weekLabel}>Wed</Text>
            </View>

            <View style={styles.weekColumn}>
              <View style={[styles.weekBar, { height: 55 }]} />
              <Text style={styles.weekLabel}>Thu</Text>
            </View>
          </View>
        </View>

        {/* Open Space / Future Widget */}
        <View style={[styles.card, styles.halfCard, styles.noRightMargin]}>
          <Text style={styles.cardTitle}>Overview</Text>
          <View style={styles.cardDivider} />
          <Text style={styles.placeholderText}>Family updates, priorities, or availability can go here later.</Text>
        </View>
      </View>

      {/* Voice Button */}
      <TouchableOpacity style={styles.voiceButton}>
        <Text style={styles.voiceButtonText}>Voice</Text>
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

  menuButton: {
    width: 40,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  menuIcon: {
    fontSize: 24,
    color: '#2D241C',
    fontWeight: '600',
  },

  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#241E19',
    letterSpacing: 0.4,
  },

  topBarSpacer: {
    width: 40,
  },

  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  actionButton: {
    flex: 1,
    backgroundColor: '#E3D3BE',
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  actionButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#3A312A',
    letterSpacing: 0.2,
  },

  gridRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },

  halfCard: {
    flex: 1,
    marginRight: 10,
    minHeight: 170,
  },

  noRightMargin: {
    marginRight: 0,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#2E261F',
    marginBottom: 10,
    letterSpacing: 0.2
  },

  cardDivider: {
    height: 1,
    backgroundColor: '#EFE5DA',
    marginBottom: 12,
  },

  listItem: {
    fontSize: 15,
    color: '#5B4F45',
    marginBottom: 10,
    lineHeight: 22,
  },

  calendarBox: {
    marginTop: 4,
  },

  calendarRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  calendarDay: {
    width: 22,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
    color: '#8C7763',
  },

  calendarDate: {
    width: 22,
    textAlign: 'center',
    fontSize: 13,
    color: '#3F352C',
  },

  weekBars: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 8,
    height: 125,
  },

  weekColumn: {
    alignItems: 'center',
    flex: 1,
  },

  weekBar: {
    width: 28,
    backgroundColor: '#D8C4AA',
    borderRadius: 12,
    marginBottom: 8,
  },

  weekLabel: {
    fontSize: 12,
    color: '#6A5A4B',
    fontWeight: '600',
  },

  placeholderText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#6C6259',
    marginTop: 6,
  },

  voiceButton: {
    position: 'absolute',
    right: 24,
    bottom: 32,
    width: 75,
    height: 75,
    borderRadius: 38,
    backgroundColor: '#CBB190',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },

  voiceButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2E241B',
  },
  
  todayCard: {
    padding: 22,
    borderWidth: 1,
    borderColor: '#F0E6DC',
},
});

