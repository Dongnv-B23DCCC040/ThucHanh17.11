import React, { useState } from 'react';
import {
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  FlatList,
  Alert,
  Keyboard,
} from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

type TodoItem = { id: string; text: string };

export default function TodoScreen() {
  const [text, setText] = useState<string>('');
  const [items, setItems] = useState<TodoItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const addItem = () => {
    const value = text.trim();
    if (!value) {
      setError('Vui lòng nhập tên công việc.');
      setTimeout(() => setError(null), 2000);
      return;
    }
    const newItem: TodoItem = { id: String(Date.now()), text: value };
    setItems(prev => [newItem, ...prev]);
    setText('');
    setError(null);
    Keyboard.dismiss();
  };

  const removeItem = (id: string) => {
    // trực tiếp loại bỏ; có thể thay bằng confirm nếu muốn
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const renderItem = ({ item }: { item: TodoItem }) => (
    <TouchableOpacity
      onPress={() => removeItem(item.id)}
      activeOpacity={0.7}
      style={styles.itemRow}>
      <ThemedText style={styles.itemText}>{item.text}</ThemedText>
      <ThemedText style={styles.itemHint}>Chạm để xóa</ThemedText>
    </TouchableOpacity>
  );

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#FEF3C7', dark: '#2B2B2B' }}
      headerImage={
        <IconSymbol size={220} color="#F59E0B" name="clipboard.list" style={styles.headerImage} />
      }>
      <ThemedView style={styles.outer}>
        <ThemedText type="title" style={[styles.title, { fontFamily: Fonts.rounded }]}>
          To‑Do
        </ThemedText>

        <ThemedView style={styles.card}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Thêm công việc
          </ThemedText>

          <View style={styles.inputRow}>
            <TextInput
              placeholder="Nhập công việc..."
              placeholderTextColor="#9AA4B2"
              value={text}
              onChangeText={setText}
              style={styles.input}
              returnKeyType="done"
              onSubmitEditing={addItem}
            />
            <TouchableOpacity style={styles.addButton} onPress={addItem} activeOpacity={0.8}>
              <ThemedText style={styles.addButtonText}>Thêm</ThemedText>
            </TouchableOpacity>
          </View>

          {error ? <ThemedText style={styles.errorText}>{error}</ThemedText> : null}

          <ThemedText type="defaultSemiBold" style={styles.listLabel}>
            Danh sách việc
          </ThemedText>

          <View style={styles.listBox}>
            {items.length === 0 ? (
              <ThemedText style={styles.emptyText}>Chưa có công việc</ThemedText>
            ) : (
              <FlatList
                data={items}
                keyExtractor={i => i.id}
                renderItem={renderItem}
                ItemSeparatorComponent={() => <View style={styles.sep} />}
              />
            )}
          </View>
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#F59E0B',
    bottom: -70,
    left: -12,
    position: 'absolute',
  },
  outer: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  title: {
    fontSize: 26,
    marginBottom: 12,
  },
  card: {
    backgroundColor: Platform.select({ ios: 'white', android: '#fff' }),
    borderRadius: 14,
    padding: 14,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowOffset: { width: 0, height: 6 },
        shadowRadius: 12,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    color: '#2F3A45',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E6EEF9',
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#FBFEFF',
    minHeight: 48,
  },
  addButton: {
    marginLeft: 8,
    backgroundColor: '#10B981',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  errorText: {
    color: '#DC2626',
    marginTop: 8,
    fontSize: 13,
  },
  listLabel: {
    marginTop: 12,
    marginBottom: 8,
    fontSize: 14,
    color: '#2F3A45',
  },
  listBox: {
    borderRadius: 10,
    padding: 8,
    minHeight: 80,
    backgroundColor: '#FAFBFC',
    borderWidth: 1,
    borderColor: '#EEF2F6',
  },
  emptyText: {
    color: '#9AA4B2',
    fontStyle: 'italic',
    padding: 8,
  },
  itemRow: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  itemText: {
    fontSize: 15,
    color: '#0F172A',
  },
  itemHint: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  sep: {height: 8},
});