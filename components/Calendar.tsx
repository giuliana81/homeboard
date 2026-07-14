import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type CalendarDay = {
  day: number | null;
  isToday: boolean;
};

export default function CalendarCard() {
  // # Current date
  const today = new Date();

  // # Selected day state
  const [selectedDay, setSelectedDay] = useState(today.getDate());

  // # Current month and year
  const currentMonth = today.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const currentYear = today.getFullYear();

  // # Calendar setup
  const year = today.getFullYear();
  const month = today.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // # Create empty slots before first day
  const calendarDays: CalendarDay[] = [];

  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push({ day: null, isToday: false });
  }

  // # Add real month days
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({
      day,
      isToday: day === today.getDate(),
    });
  }

  // # Add empty slots after last day so every row has 7 cells
  while (calendarDays.length % 7 !== 0) {
    calendarDays.push({
      day: null,
      isToday: false,
    });
  }

  // # Break calendar into weeks
  const weeks = [];

  for (let i = 0; i < calendarDays.length; i += 7) {
    weeks.push(calendarDays.slice(i, i + 7));
  }

  return (
    <View style={[styles.card, styles.calendarCard, { height: 190, maxHeight: 190 }]}>
      {/* # Calendar title */}
      <Text style={styles.calendarTitle}>
        {currentMonth} {currentYear}
      </Text>

      {/* # Weekday labels */}
      <View style={styles.calendarRow}>
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
          <Text key={index} style={styles.calendarHeaderText}>
            {day}
          </Text>
        ))}
      </View>

      {/* # Calendar grid */}
      <View style={styles.calendarGrid}>
        {weeks.map((week, weekIndex) => (
          <View key={weekIndex} style={styles.calendarRow}>
            {week.map((item, dayIndex) => {
              const isSelected = item.day === selectedDay;

              return (
                <TouchableOpacity
                  key={dayIndex}
                  style={styles.calendarCell}
                  activeOpacity={0.8}
                  disabled={!item.day}
                  onPress={() => item.day && setSelectedDay(item.day)}
                >
                  {item.day ? (
                    <View
                      style={[
                        styles.dayCircle,
                        item.isToday && styles.todayCircle,
                        isSelected && styles.selectedDayCircle,
                      ]}
                    >
                      <Text
                        style={[
                          styles.calendarCellText,
                          isSelected && styles.selectedDayText,
                        ]}
                      >
                        {item.day}
                      </Text>
                    </View>
                  ) : (
                    <Text style={styles.calendarEmptyText}> </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>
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

  // # Calendar container
  calendarCard: {
    flex: 0.95,
    height: 165,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },

  // # Calendar title
  calendarTitle: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1.4,
    color: '#9B8575',
    marginBottom: 10,
  },

  // # Calendar layout
  calendarGrid: {
    gap: 2,
  },

  calendarRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginBottom: 4,
},

  calendarCell: {
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // # Day text
  calendarCellText: {
    fontSize: 11,
    color: '#8F7A6B',
  },

  calendarHeaderText: {
    width: 20,
    textAlign: 'center',
    fontWeight: '700',
    color: '#A48C7B',
    fontSize: 10,
  },

  calendarEmptyText: {
    color: 'transparent',
  },

  // # Day circle styles
  dayCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  todayCircle: {
    backgroundColor: '#F1E7DD',
  },

  selectedDayCircle: {
    backgroundColor: '#E8D9C8',
  },

  selectedDayText: {
    fontWeight: '700',
    color: '#715A4A',
  },
});
