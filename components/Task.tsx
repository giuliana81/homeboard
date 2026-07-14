import { Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type Task = {
  id: number;
  text: string;
  done: boolean;
};

const TASKS_STORAGE_KEY = 'homeboard_tasks';

export default function TaskCard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');

  const remainingTasks = tasks.filter((task) => !task.done).length;

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    saveTasks();
  }, [tasks]);

  const loadTasks = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem(TASKS_STORAGE_KEY);

      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      } else {
        setTasks([
          { id: 1, text: 'Schedule dentist appointment', done: false },
          { id: 2, text: 'Team check-in at 2 PM', done: false },
          { id: 3, text: 'Water plants', done: false },
        ]);
      }
    } catch (error) {
      console.log('Error loading tasks:', error);
    }
  };

  const saveTasks = async () => {
    try {
      await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.log('Error saving tasks:', error);
    }
  };

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const addTask = () => {
    if (newTask.trim() === '') return;

    const task: Task = {
      id: Date.now(),
      text: newTask.trim(),
      done: false,
    };

    setTasks([...tasks, task]);
    setNewTask('');
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <View style={[styles.card, styles.todayCard]}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.sectionLabel}>TODAY</Text>

        <View style={styles.countBadge}>
          <Text style={styles.countText}>{remainingTasks}</Text>
        </View>
      </View>

      <View style={styles.addTaskRow}>
        <TextInput
          style={styles.input}
          placeholder="Add a task..."
          placeholderTextColor="#B8A99D"
          value={newTask}
          onChangeText={setNewTask}
        />

        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Feather name="plus" size={22} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.divider} />

      {tasks.map((task) => (
        <View key={task.id} style={styles.taskRow}>
          <TouchableOpacity
            style={styles.taskLeft}
            activeOpacity={0.8}
            onPress={() => toggleTask(task.id)}
          >
            <View style={[styles.checkboxOuter, task.done && styles.checkboxChecked]}>
              {task.done ? <Feather name="check" size={12} color="#fff" /> : null}
            </View>

            <Text style={[styles.taskText, task.done && styles.taskTextDone]}>
              {task.text}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => deleteTask(task.id)}>
            <Feather name="trash-2" size={16} color="#B98B7D" />
          </TouchableOpacity>
        </View>
      ))}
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

  // # Today card container
  todayCard: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 14,
  },

  // # Header row
  cardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: '#9B8575',
  },

  countBadge: {
    minWidth: 26,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EADDD2',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },

  countText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#715A4A',
  },

  addTaskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },

  input: {
    flex: 1,
    backgroundColor: '#FFFDF9',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 14,
    color: '#715A4A',
  },

  addButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#A8B89A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  taskLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  divider: {
    height: 1,
    backgroundColor: '#F3EAE2',
  },

  // # Task row
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 10,
  },

  // # Checkbox
  checkboxOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D8C9BC',
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxChecked: {
    backgroundColor: '#BFC9AE',
    borderColor: '#BFC9AE',
  },

  // # Task text
  taskText: {
    flex: 1,
    fontSize: 15,
    color: '#715A4A',
  },

  taskTextDone: {
    textDecorationLine: 'line-through',
    color: '#9B8575',
  },
});
