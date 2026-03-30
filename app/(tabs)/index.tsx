import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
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

        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionButtonText}>Quick Note</Text>
        </TouchableOpacity>
      </View>

      {/* Main Dashboard Grid */}
      <View style={styles.gridRow}>
        {/* Today */}
        <View style={[styles.card, styles.halfCard]}>
          <Text style={styles.cardTitle}>Today</Text>
          <View style={styles.cardDivider} />
          <Text style={styles.listItem}>• Buy diapers</Text>
          <Text style={styles.listItem}>• Call mom</Text>
          <Text style={styles.listItem}>• Dinner at 6</Text>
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
    backgroundColor: '#F5F2ED',
    paddingHorizontal: 20,
    paddingTop: 10,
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
    fontSize: 30,
    fontWeight: '700',
    color: '#1E1A17',
    letterSpacing: 0.3,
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
    backgroundColor: '#D8C4AA',
    paddingVertical: 16,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },

  actionButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#2F251C',
  },

  gridRow: {
    flexDirection: 'row',
    marginBottom: 18,
  },

  halfCard: {
    flex: 1,
    marginRight: 12,
    minHeight: 190,
  },

  noRightMargin: {
    marginRight: 0,
  },

  card: {
    backgroundColor: '#FFFCF8',
    borderRadius: 26,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#211B16',
    marginBottom: 8,
  },

  cardDivider: {
    height: 1,
    backgroundColor: '#E9DED2',
    marginBottom: 12,
  },

  listItem: {
    fontSize: 16,
    color: '#3A312A',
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
    bottom: 36,
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#CBB190',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },

  voiceButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2E241B',
  },
});

