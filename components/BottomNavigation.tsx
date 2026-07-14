import { Feather, Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type BottomNavigationProps = {
  activeTab?: 'home' | 'calendar' | 'voice' | 'lists' | 'more';
};

export default function BottomNavigation({
  activeTab = 'home',
}: BottomNavigationProps) {
  return (
    <View style={styles.bottomNavOuter}>
      <View style={styles.bottomNav}>
        {/* # Home */}
        <TouchableOpacity style={styles.navItem} activeOpacity={0.8}>
          <Ionicons
            name="home"
            size={20}
            color={activeTab === 'home' ? '#715A4A' : '#9B8575'}
          />
          <Text style={activeTab === 'home' ? styles.navText : styles.navTextMuted}>
            Home
          </Text>
        </TouchableOpacity>

        {/* # Calendar */}
        <TouchableOpacity style={styles.navItem} activeOpacity={0.8}>
          <Ionicons
            name="calendar-outline"
            size={20}
            color={activeTab === 'calendar' ? '#715A4A' : '#9B8575'}
          />
          <Text style={activeTab === 'calendar' ? styles.navText : styles.navTextMuted}>
            Calendar
          </Text>
        </TouchableOpacity>

        {/* # Voice */}
        <TouchableOpacity style={styles.voiceButton} activeOpacity={0.85}>
          <Feather name="mic" size={22} color="#715A4A" />
        </TouchableOpacity>

        {/* # Lists */}
        <TouchableOpacity style={styles.navItem} activeOpacity={0.8}>
          <Ionicons
            name="list-outline"
            size={20}
            color={activeTab === 'lists' ? '#715A4A' : '#9B8575'}
          />
          <Text style={activeTab === 'lists' ? styles.navText : styles.navTextMuted}>
            Lists
          </Text>
        </TouchableOpacity>

        {/* # More */}
        <TouchableOpacity style={styles.navItem} activeOpacity={0.8}>
          <Ionicons
            name="grid-outline"
            size={20}
            color={activeTab === 'more' ? '#715A4A' : '#9B8575'}
          />
          <Text style={activeTab === 'more' ? styles.navText : styles.navTextMuted}>
            More
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // # Bottom navigation wrapper
  bottomNavOuter: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 16,
  },

  // # Bottom navigation bar
  bottomNav: {
    height: 70,
    borderRadius: 39,
    backgroundColor: '#FBF7F2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    shadowColor: '#A68B79',
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },

  // # Regular nav item
  navItem: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minWidth: 48,
  },

  // # Active nav text
  navText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#715A4A',
  },

  // # Inactive nav text
  navTextMuted: {
    fontSize: 11,
    fontWeight: '500',
    color: '#9B8575',
  },

  // # Center voice button
  voiceButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#F1E7DD',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -14,
    shadowColor: '#A68B79',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 5 },
    elevation: 5,
  },
});
