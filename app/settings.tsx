import { Feather, Ionicons } from '@expo/vector-icons';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function SettingsScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.page}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* # Header */}
          <View style={styles.headerRow}>
            <TouchableOpacity style={styles.iconButton} activeOpacity={0.8}>
              <Feather name="chevron-left" size={22} color="#715A4A" />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Settings</Text>

            <View style={styles.headerSpacer} />
          </View>

          {/* # Preferences section */}
          <Text style={styles.sectionLabel}>PREFERENCES</Text>
          <View style={[styles.card, styles.sectionCard]}>
            <TouchableOpacity style={styles.settingRow} activeOpacity={0.8}>
              <View style={styles.settingLeft}>
                <View style={styles.iconWrap}>
                  <Ionicons name="color-palette-outline" size={18} color="#715A4A" />
                </View>
                <View>
                  <Text style={styles.settingTitle}>Theme</Text>
                  <Text style={styles.settingSubtitle}>Soft luxury</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={18} color="#9B8575" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingRow} activeOpacity={0.8}>
              <View style={styles.settingLeft}>
                <View style={styles.iconWrap}>
                  <Ionicons name="notifications-outline" size={18} color="#715A4A" />
                </View>
                <View>
                  <Text style={styles.settingTitle}>Notifications</Text>
                  <Text style={styles.settingSubtitle}>Reminders and gentle nudges</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={18} color="#9B8575" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingRow} activeOpacity={0.8}>
              <View style={styles.settingLeft}>
                <View style={styles.iconWrap}>
                  <Ionicons name="moon-outline" size={18} color="#715A4A" />
                </View>
                <View>
                  <Text style={styles.settingTitle}>Household Mode</Text>
                  <Text style={styles.settingSubtitle}>Morning mode</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={18} color="#9B8575" />
            </TouchableOpacity>
          </View>

          {/* # Account section */}
          <Text style={styles.sectionLabel}>ACCOUNT</Text>
          <View style={[styles.card, styles.sectionCard]}>
            <TouchableOpacity style={styles.settingRow} activeOpacity={0.8}>
              <View style={styles.settingLeft}>
                <View style={styles.iconWrap}>
                  <Ionicons name="person-outline" size={18} color="#715A4A" />
                </View>
                <View>
                  <Text style={styles.settingTitle}>Profile</Text>
                  <Text style={styles.settingSubtitle}>Household and personal info</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={18} color="#9B8575" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingRow} activeOpacity={0.8}>
              <View style={styles.settingLeft}>
                <View style={styles.iconWrap}>
                  <Ionicons name="shield-outline" size={18} color="#715A4A" />
                </View>
                <View>
                  <Text style={styles.settingTitle}>Privacy</Text>
                  <Text style={styles.settingSubtitle}>Family visibility and permissions</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={18} color="#9B8575" />
            </TouchableOpacity>
          </View>

          {/* # About section */}
          <Text style={styles.sectionLabel}>ABOUT</Text>
          <View style={[styles.card, styles.sectionCard]}>
            <TouchableOpacity style={styles.settingRow} activeOpacity={0.8}>
              <View style={styles.settingLeft}>
                <View style={styles.iconWrap}>
                  <Ionicons name="help-circle-outline" size={18} color="#715A4A" />
                </View>
                <View>
                  <Text style={styles.settingTitle}>Help & Support</Text>
                  <Text style={styles.settingSubtitle}>Get help using HomeBoard</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={18} color="#9B8575" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.settingRow} activeOpacity={0.8}>
              <View style={styles.settingLeft}>
                <View style={styles.iconWrap}>
                  <Ionicons name="information-circle-outline" size={18} color="#715A4A" />
                </View>
                <View>
                  <Text style={styles.settingTitle}>Version</Text>
                  <Text style={styles.settingSubtitle}>HomeBoard 0.1</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={18} color="#9B8575" />
            </TouchableOpacity>
          </View>
        </ScrollView>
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
    paddingBottom: 40,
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

  // # Labels
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: '#9B8575',
    marginBottom: 8,
    marginLeft: 4,
  },

  // # Shared cards
  card: {
    backgroundColor: '#FCF8F3',
    borderRadius: 28,
    shadowColor: '#A68B79',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 5 },
    elevation: 3,
  },
  sectionCard: {
    paddingVertical: 6,
    marginBottom: 18,
  },

  // # Rows
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F3E8DE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#715A4A',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 12,
    color: '#9B8575',
  },

  // # Divider
  divider: {
    height: 1,
    backgroundColor: '#F3EAE2',
    marginHorizontal: 14,
  },
});