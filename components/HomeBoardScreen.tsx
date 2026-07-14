import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import BottomNavigation from './BottomNavigation';
import CalendarCard from './Calendar';
import DashboardCard from './Dashboard';
import QuickNotesCard from './QuickNotes';
import ShoppingListCard from './ShoppingList';
import SlideMenu from './SlideMenu';
import TaskCard from './Task';

export default function HomeBoardScreen() {
  // # Menu open/close state
  const [menuOpen, setMenuOpen] = useState(false);

  // # Real-time date
  const today = new Date();

  const dayName = today.toLocaleDateString('en-US', {
    weekday: 'long',
  });

  const day = today.getDate();
  const month = today
    .toLocaleDateString('en-US', { month: 'long' })
    .toUpperCase();
  const year = today.getFullYear();

  const formattedDate = `${day} ${month} ${year}`;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.page}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* # Header */}
          <View style={styles.headerRow}>
            <TouchableOpacity
              style={styles.iconButton}
              activeOpacity={0.8}
              onPress={() => setMenuOpen(true)}
            >
              <Feather name="menu" size={22} color="#715A4A" />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>HomeBoard</Text>

            <View style={styles.headerSpacer} />
          </View>

          {/* # Top row: Date card + Calendar card */}
          <View style={styles.topCardsRow}>
            <View style={[styles.card, styles.dateCard, { height: 180, maxHeight: 180 }]}>
              <Text style={styles.scriptText}>{dayName}</Text>
              <Text style={styles.dateText}>{formattedDate}</Text>
            </View>

            <CalendarCard />
          </View>

          {/* # Today Tasks */}
          <TaskCard />

          {/* # Quick Note + Shopping List */}
          <View style={styles.middleRow}>
            <QuickNotesCard />
            <ShoppingListCard />
          </View>

          {/* # Dashboard */}
          <DashboardCard />
        </ScrollView>

        {/* # Slide Menu */}
        <SlideMenu visible={menuOpen} onClose={() => setMenuOpen(false)} />

        {/* # Bottom Navigation */}
        <BottomNavigation activeTab="home" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // # Page shell
  safeArea: {
    flex: 1,
    backgroundColor: '#F6EEE7',
  },

  page: {
    flex: 1,
    backgroundColor: '#F5EEE7',
  },

  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 130,
  },

  // # Header
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  iconButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FBF7F2',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#A68B79',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

  headerTitle: {
    fontSize: 21,
    fontWeight: '600',
    color: '#715A4A',
    letterSpacing: 0.2,
  },

  headerSpacer: {
    width: 46,
  },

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

  // # Top section
  topCardsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },

  dateCard: {
    flex: 0.95,
    height: 165,
    paddingHorizontal: 16,
    paddingVertical: 16,
    justifyContent: 'flex-start',
  },

  scriptText: {
    fontSize: 30,
    fontStyle: 'italic',
    color: '#8D6F5A',
    marginTop: 12,
    marginBottom: 40,
  },

  dateText: {
    fontSize: 14,
    fontWeight: '400',
    letterSpacing: 1.4,
    color: '#9B8575',
  },

  // # Quick Note + Shopping row
  middleRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
});