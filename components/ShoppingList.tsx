import { Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type GroceryItem = {
  id: number;
  name: string;
  done: boolean;
};

const SHOPPING_STORAGE_KEY = 'homeboard_shopping_list';

export default function ShoppingListCard() {
  const [groceries, setGroceries] = useState<GroceryItem[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newItem, setNewItem] = useState('');

  const undoneCount = groceries.filter((item) => !item.done).length;

  useEffect(() => {
    loadGroceries();
  }, []);

  useEffect(() => {
    saveGroceries();
  }, [groceries]);

  const loadGroceries = async () => {
    try {
      const savedGroceries = await AsyncStorage.getItem(SHOPPING_STORAGE_KEY);

      if (savedGroceries) {
        setGroceries(JSON.parse(savedGroceries));
      } else {
        setGroceries([
          { id: 1, name: 'Bananas', done: true },
          { id: 2, name: 'Almond milk', done: false },
          { id: 3, name: 'Bread', done: false },
        ]);
      }
    } catch (error) {
      console.log('Error loading groceries:', error);
    }
  };

  const saveGroceries = async () => {
    try {
      await AsyncStorage.setItem(
        SHOPPING_STORAGE_KEY,
        JSON.stringify(groceries)
      );
    } catch (error) {
      console.log('Error saving groceries:', error);
    }
  };

  const toggleGrocery = (id: number) => {
    setGroceries(
      groceries.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const addGroceryItem = () => {
    if (!newItem.trim()) return;

    const itemToAdd: GroceryItem = {
      id: Date.now(),
      name: newItem.trim(),
      done: false,
    };

    setGroceries([...groceries, itemToAdd]);
    setNewItem('');
    setModalVisible(false);
  };

  const deleteGroceryItem = (id: number) => {
    setGroceries(groceries.filter((item) => item.id !== id));
  };

  return (
    <View style={[styles.card, styles.halfCard]}>
      <View style={styles.shoppingHeaderRow}>
        <Text style={styles.sectionLabel}>SHOPPING LIST</Text>

        <View style={styles.countBadge}>
          <Text style={styles.countBadgeText}>{undoneCount}</Text>
        </View>
      </View>

      <View style={styles.shoppingItemsWrap}>
        {groceries.map((item) => (
          <View key={item.id} style={styles.shoppingItemRow}>
    <TouchableOpacity
      style={styles.shoppingItemLeft}
      activeOpacity={0.8}
      onPress={() => toggleGrocery(item.id)}
    >
      <View style={[styles.smallCheck, item.done && styles.smallCheckDone]}>
        {item.done ? (
          <Feather name="check" size={12} color="#715A4A" />
        ) : null}
      </View>

      <Text style={[styles.shoppingItemText, item.done && styles.itemDone]}>
        {item.name}
      </Text>
    </TouchableOpacity>

    <TouchableOpacity onPress={() => deleteGroceryItem(item.id)}>
      <Feather name="trash-2" size={15} color="#B98B7D" />
    </TouchableOpacity>
  </View>
))}
</View>

      <TouchableOpacity
        style={styles.pillButton}
        activeOpacity={0.85}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.pillButtonText}>+ Add Item</Text>
      </TouchableOpacity>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Add Shopping Item</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter item name"
              placeholderTextColor="#B29B8C"
              value={newItem}
              onChangeText={setNewItem}
            />

            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={styles.cancelButton}
                activeOpacity={0.85}
                onPress={() => {
                  setNewItem('');
                  setModalVisible(false);
                }}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.addButton}
                activeOpacity={0.85}
                onPress={addGroceryItem}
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

  halfCard: {
    flex: 1,
    minHeight: 218,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },

  // # Section label
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.8,
    color: '#9B8575',
  },

  // # Shopping header
  shoppingHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  countBadge: {
    minWidth: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F1E7DD',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },

  countBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#715A4A',
  },

  // # Shopping item list
  shoppingItemsWrap: {
    gap: 12,
    marginBottom: 18,
  },

  shoppingItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  shoppingItemLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  smallCheck: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D9CCBF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  smallCheckDone: {
    backgroundColor: '#E8DFD3',
  },

  shoppingItemText: {
    fontSize: 14,
    color: '#715A4A',
  },

  itemDone: {
    textDecorationLine: 'line-through',
    color: '#9B8575',
  },

  // # Add item button
  pillButton: {
    marginTop: 'auto',
    backgroundColor: '#F1E7DD',
    borderRadius: 999,
    paddingVertical: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },

  pillButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#715A4A',
  },

  // # Popup background
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(61, 45, 34, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  // # Popup card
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
