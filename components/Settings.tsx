import { Feather, Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type SettingsItem = {
  id: number;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const settingsItems: SettingsItem[] = [
  {
    id: 1,
    title: 'Theme',
    subtitle: 'Soft luxury',
    icon: 'color-palette-outline',
  },
  {
    id: 2,
    title: 'Notifications',
    subtitle: 'Reminders and gentle nudges',
    icon: 'notifications-outline',
  },
  {
    id: 3,
    title: 'Household Mode',
    subtitle: 'Morning mode',
    icon: 'moon-outline',
  },
  {
    id: 4,
    title: 'Privacy',
    subtitle: 'Family visibility and permissions',
    icon: 'shield-outline',
  },
];

export default function SettingsCard() {
  return (
    <View style={[styles.card, styles.sectionCard]}>
      {settingsItems.map((item, index) => (
        <View key={item.id}>
          <TouchableOpacity style={styles.settingRow} activeOpacity={0.8}>
            <View style={styles.settingLeft}>
              <View style={styles.iconWrap}>
                <Ionicons name={item.icon} size={18} color="#715A4A" />
              </View>

              <View style={styles.settingTextWrap}>
                <Text style={styles.settingTitle}>{item.title}</Text>
                <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
              </View>
            </View>

            <Feather name="chevron-right" size={18} color="#9B8575" />
          </TouchableOpacity>

          {index !== settingsItems.length - 1 ? (
            <View style={styles.divider} />
          ) : null}
        </View>
      ))}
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

  // # Settings card container
  sectionCard: {
    paddingVertical: 6,
    marginBottom: 18,
  },

  // # Setting row
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },

  // # Left side of setting row
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  // # Icon circle
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F3E8DE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  // # Text wrapper
  settingTextWrap: {
    flex: 1,
  },

  // # Setting title
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#715A4A',
    marginBottom: 2,
  },

  // # Setting subtitle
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


components/HouseholdCard.tsx

import React, { useState } from 'react';
import {
    Modal,
    TextInput
} from 'react-native';

type HouseholdMember = {
  id: number;
  name: string;
  role: string;
  status: string;
};

export default function HouseholdCard() {
  // # Household member state
  const [members, setMembers] = useState<HouseholdMember[]>([
    { id: 1, name: 'Giuliana', role: 'Owner', status: 'Available' },
    { id: 2, name: 'Mya', role: 'Member', status: 'Busy' },
    { id: 3, name: 'Jamari', role: 'Member', status: 'Free after 6' },
  ]);

  // # Add member popup state
  const [modalVisible, setModalVisible] = useState(false);

  // # New member input
  const [newMemberName, setNewMemberName] = useState('');

  // # Add household member
  const addMember = () => {
    if (!newMemberName.trim()) return;

    const memberToAdd: HouseholdMember = {
      id: Date.now(),
      name: newMemberName.trim(),
      role: 'Member',
      status: 'Available',
    };

    setMembers([...members, memberToAdd]);
    setNewMemberName('');
    setModalVisible(false);
  };

  // # Remove household member
  const removeMember = (id: number) => {
    setMembers(members.filter((member) => member.id !== id));
  };

  // # Create initials from member name
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <View style={[styles.card, styles.householdCard]}>
      {/* # Household header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.sectionLabel}>HOUSEHOLD</Text>
          <Text style={styles.householdTitle}>The Gardner Home</Text>
        </View>

        <View style={styles.memberCountBadge}>
          <Text style={styles.memberCountText}>{members.length}</Text>
        </View>
      </View>

      {/* # Household members */}
      <View style={styles.memberList}>
        {members.map((member) => (
          <View key={member.id} style={styles.memberRow}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>{getInitials(member.name)}</Text>
            </View>

            <View style={styles.memberTextWrap}>
              <Text style={styles.memberName}>{member.name}</Text>
              <Text style={styles.memberMeta}>
                {member.role} • {member.status}
              </Text>
            </View>

            {member.role !== 'Owner' ? (
              <TouchableOpacity
                style={styles.removeButton}
                activeOpacity={0.8}
                onPress={() => removeMember(member.id)}
              >
                <Feather name="x" size={16} color="#9B8575" />
              </TouchableOpacity>
            ) : (
              <Ionicons name="home-outline" size={18} color="#9B8575" />
            )}
          </View>
        ))}
      </View>

      {/* # Add member button */}
      <TouchableOpacity
        style={styles.pillButton}
        activeOpacity={0.85}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.pillButtonText}>+ Invite Member</Text>
      </TouchableOpacity>

      {/* # Add member popup */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Invite Household Member</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter member name"
              placeholderTextColor="#B29B8C"
              value={newMemberName}
              onChangeText={setNewMemberName}
            />

            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={styles.cancelButton}
                activeOpacity={0.85}
                onPress={() => {
                  setNewMemberName('');
                  setModalVisible(false);
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.addButton}
                activeOpacity={0.85}
                onPress={addMember}
              >
                <Text style={styles.addButtonText}>Add</Text>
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

  // # Household card container
  householdCard: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 14,
  },

  // # Header
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: '#9B8575',
    marginBottom: 6,
  },

  householdTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#715A4A',
  },

  memberCountBadge: {
    minWidth: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F1E7DD',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },

  memberCountText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#715A4A',
  },

  // # Member list
  memberList: {
    gap: 12,
    marginBottom: 18,
  },

  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatarCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F3E8DE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  avatarText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#715A4A',
  },

  memberTextWrap: {
    flex: 1,
  },

  memberName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#715A4A',
    marginBottom: 2,
  },

  memberMeta: {
    fontSize: 12,
    color: '#9B8575',
  },

  removeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F1E7DD',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // # Add member button
  pillButton: {
    backgroundColor: '#F1E7DD',
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pillButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#715A4A',
  },

  // # Modal background
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(61, 45, 34, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  // # Modal card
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
    backgroundColor: '#F5EEE7',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#715A4A',
    marginBottom: 16,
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


components/DesignSettingsCard.tsx

import React from 'react';

type ThemeOption = 'Soft Luxury' | 'Cozy Kitchen' | 'Minimal' | 'Sunday Reset';
type AccentOption = 'Warm Brown' | 'Soft Beige' | 'Sage' | 'Rose';
type FontOption = 'Classic' | 'Modern' | 'Cursive Accent';

export default function DesignSettingsCard() {
  // # Design setting states
  const [selectedTheme, setSelectedTheme] = useState<ThemeOption>('Soft Luxury');
  const [selectedAccent, setSelectedAccent] = useState<AccentOption>('Warm Brown');
  const [selectedFont, setSelectedFont] = useState<FontOption>('Classic');

  // # Design options
  const themes: ThemeOption[] = ['Soft Luxury', 'Cozy Kitchen', 'Minimal', 'Sunday Reset'];
  const accents: AccentOption[] = ['Warm Brown', 'Soft Beige', 'Sage', 'Rose'];
  const fonts: FontOption[] = ['Classic', 'Modern', 'Cursive Accent'];

  return (
    <View style={[styles.card, styles.designCard]}>
      {/* # Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.sectionLabel}>DESIGN SETTINGS</Text>
          <Text style={styles.cardTitle}>Customize HomeBoard</Text>
        </View>

        <View style={styles.iconCircle}>
          <Ionicons name="color-palette-outline" size={20} color="#715A4A" />
        </View>
      </View>

      {/* # Theme selector */}
      <View style={styles.settingBlock}>
        <Text style={styles.settingTitle}>Theme</Text>

        <View style={styles.optionWrap}>
          {themes.map((theme) => (
            <TouchableOpacity
              key={theme}
              style={[
                styles.optionPill,
                selectedTheme === theme && styles.optionPillActive,
              ]}
              activeOpacity={0.85}
              onPress={() => setSelectedTheme(theme)}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedTheme === theme && styles.optionTextActive,
                ]}
              >
                {theme}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* # Accent selector */}
      <View style={styles.settingBlock}>
        <Text style={styles.settingTitle}>Accent Color</Text>

        <View style={styles.colorRow}>
          {accents.map((accent) => (
            <TouchableOpacity
              key={accent}
              style={[
                styles.colorOption,
                selectedAccent === accent && styles.colorOptionActive,
              ]}
              activeOpacity={0.85}
              onPress={() => setSelectedAccent(accent)}
            >
              <View style={[styles.colorDot, getAccentStyle(accent)]} />
              <Text style={styles.colorText}>{accent}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* # Font selector */}
      <View style={styles.settingBlock}>
        <Text style={styles.settingTitle}>Typography</Text>

        <View style={styles.optionWrap}>
          {fonts.map((font) => (
            <TouchableOpacity
              key={font}
              style={[
                styles.optionPill,
                selectedFont === font && styles.optionPillActive,
              ]}
              activeOpacity={0.85}
              onPress={() => setSelectedFont(font)}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedFont === font && styles.optionTextActive,
                ]}
              >
                {font}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* # Preview card */}
      <View style={styles.previewCard}>
        <View style={styles.previewTopRow}>
          <Text style={styles.previewLabel}>PREVIEW</Text>
          <Feather name="check-circle" size={16} color="#715A4A" />
        </View>

        <Text style={styles.previewTitle}>{selectedTheme}</Text>
        <Text style={styles.previewSubtitle}>
          {selectedAccent} accent • {selectedFont} typography
        </Text>
      </View>
    </View>
  );
}

// # Returns color dot style based on selected accent name
function getAccentStyle(accent: AccentOption) {
  switch (accent) {
    case 'Warm Brown':
      return { backgroundColor: '#715A4A' };
    case 'Soft Beige':
      return { backgroundColor: '#E8D9C8' };
    case 'Sage':
      return { backgroundColor: '#BFC9AE' };
    case 'Rose':
      return { backgroundColor: '#D8A7A7' };
    default:
      return { backgroundColor: '#715A4A' };
  }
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

  // # Main design settings card
  designCard: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 18,
  },

  // # Header
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 18,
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

  // # Setting blocks
  settingBlock: {
    marginBottom: 18,
  },

  settingTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#715A4A',
    marginBottom: 10,
  },

  // # Option pills
  optionWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  optionPill: {
    backgroundColor: '#F5EEE7',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: '#EFE3D7',
  },

  optionPillActive: {
    backgroundColor: '#715A4A',
    borderColor: '#715A4A',
  },

  optionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#715A4A',
  },

  optionTextActive: {
    color: '#FFFFFF',
  },

  // # Accent colors
  colorRow: {
    gap: 10,
  },

  colorOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5EEE7',
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#EFE3D7',
  },

  colorOptionActive: {
    borderColor: '#715A4A',
    backgroundColor: '#F1E7DD',
  },

  colorDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 10,
  },

  colorText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#715A4A',
  },

  // # Preview
  previewCard: {
    backgroundColor: '#F5EEE7',
    borderRadius: 22,
    padding: 14,
  },

  previewTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  previewLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: '#9B8575',
  },

  previewTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#715A4A',
    marginTop: 10,
    marginBottom: 4,
  },

  previewSubtitle: {
    fontSize: 12,
    color: '#9B8575',
  },
});
