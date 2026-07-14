import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// # Props for opening and closing the menu
type SlideMenuProps = {
  visible: boolean;
  onClose: () => void;
};

// # Menu item list
const menuItems = [
  'Home',
  'Calendar',
  'Quick Notes',
  'Shopping List',
  'Dashboard',
  'Settings',
];

export default function SlideMenu({ visible, onClose }: SlideMenuProps) {
    // # router for navigation
  const router = useRouter();

  // # Don't render anything if menu is closed
  if (!visible) return null;

  return (
    <View style={styles.menuOverlay}>
      {/* # Dark background behind the menu */}
      <TouchableOpacity
        style={styles.menuBackdrop}
        activeOpacity={1}
        onPress={onClose}
      />

      {/* # Slide-out menu panel */}
      <View style={styles.menuPanel}>
        {/* # Top section */}
        <View style={styles.menuTopRow}>
          <View>
            <Text style={styles.menuEyebrow}>HOUSEHOLD</Text>
            <Text style={styles.menuTitle}>HomeBoard</Text>
            <Text style={styles.menuSubtitle}>
              Calm structure for everyday life
            </Text>
          </View>

          {/* # Close button */}
          <TouchableOpacity
            style={styles.menuCloseButton}
            activeOpacity={0.8}
            onPress={onClose}
          >
            <Feather name="x" size={20} color="#715A4A" />
          </TouchableOpacity>
        </View>

        <View style={styles.menuDivider} />

        {/* # Main menu links */}
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item}
            style={styles.menuItem}
            activeOpacity={0.8}
            onPress={() => {
              onClose();

               if (item === 'Settings') {
                  router.push({
                    pathname: '/settings',
                  } as any);
              }
            }}
          >
            <Text style={styles.menuItemText}>{item}</Text>
            <Feather name="chevron-right" size={18} color="#9B8575" />
          </TouchableOpacity>
        ))}

        <View style={styles.menuDivider} />

        {/* # Bottom mode section */}
        <View style={styles.menuBottomSection}>
          <Text style={styles.menuModeLabel}>CURRENT MODE</Text>
          <View style={styles.menuModePill}>
            <Text style={styles.menuModeText}>Morning Mode</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // # Full-screen overlay
  menuOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 20,
    flexDirection: 'row',
  },

  // # Dimmed background
  menuBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(61, 45, 34, 0.18)',
  },

  // # Main side panel
  menuPanel: {
    width: '78%',
    maxWidth: 320,
    backgroundColor: '#FBF7F2',
    paddingTop: 28,
    paddingHorizontal: 18,
    paddingBottom: 28,
    shadowColor: '#7E6554',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 4, height: 0 },
    elevation: 10,
  },

  // # Header area inside menu
  menuTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },

  menuEyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.6,
    color: '#A48C7B',
    marginBottom: 8,
  },

  menuTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#715A4A',
    marginBottom: 4,
  },

  menuSubtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: '#9B8575',
    maxWidth: 180,
  },

  // # Close button
  menuCloseButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3E8DE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // # Divider lines
  menuDivider: {
    height: 1,
    backgroundColor: '#F0E7DD',
    marginVertical: 12,
  },

  // # Menu link rows
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },

  menuItemText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#715A4A',
  },

  // # Bottom section
  menuBottomSection: {
    marginTop: 6,
  },

  menuModeLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.6,
    color: '#A48C7B',
    marginBottom: 10,
  },

  menuModePill: {
    alignSelf: 'flex-start',
    backgroundColor: '#F1E7DD',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },

  menuModeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#715A4A',
  },
});