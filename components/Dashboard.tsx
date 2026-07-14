import { Feather, Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type DashboardItem = {
  id: number;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const dashboardItems: DashboardItem[] = [
  {
    id: 1,
    title: 'Morning Routine',
    subtitle: '3 tasks left',
    icon: 'sunny-outline',
  },
  {
    id: 2,
    title: 'Family Calendar',
    subtitle: '2 events today',
    icon: 'calendar-outline',
  },
];

export default function DashboardCard() {
  return (
    <>
      {/* # Dashboard heading */}
      <Text style={styles.dashboardHeading}>DASHBOARD</Text>

      {/* # Dashboard card */}
      <View style={[styles.card, styles.dashboardCard]}>
        {dashboardItems.map((item, index) => (
          <View key={item.id}>
            <TouchableOpacity style={styles.dashboardRow} activeOpacity={0.8}>
              <View style={styles.dashboardIconWrap}>
                <Ionicons name={item.icon} size={20} color="#715A4A" />
              </View>

              <View style={styles.dashboardTextWrap}>
                <Text style={styles.dashboardTitle}>{item.title}</Text>
                <Text style={styles.dashboardSubtitle}>{item.subtitle}</Text>
              </View>

              <Feather name="chevron-right" size={18} color="#9B8575" />
            </TouchableOpacity>

            {index !== dashboardItems.length - 1 ? (
              <View style={styles.divider} />
            ) : null}
          </View>
        ))}
      </View>
    </>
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

  // # Dashboard title
  dashboardHeading: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: '#9B8575',
    marginBottom: 8,
    marginLeft: 4,
  },

  // # Dashboard card container
  dashboardCard: {
    paddingVertical: 6,
  },

  // # Dashboard row
  dashboardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 14,
  },

  // # Dashboard icon circle
  dashboardIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F3E8DE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  // # Dashboard text
  dashboardTextWrap: {
    flex: 1,
  },

  dashboardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#715A4A',
    marginBottom: 2,
  },

  dashboardSubtitle: {
    fontSize: 12,
    color: '#9B8575',
  },

  // # Divider
  divider: {
    height: 1,
    backgroundColor: '#F3EAE2',
  },
});
