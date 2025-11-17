import React, { useState } from 'react';
import { Platform, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  const [content, setContent] = useState<string>('');

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#F0F4F8', dark: '#1E1E1E' }}
      headerImage={
        <IconSymbol
          size={260}
          color="#9AA4B2"
          name="chevron.left.forwardslash.chevron.right"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.outer}>
        <ThemedText type="title" style={[styles.title, { fontFamily: Fonts.rounded }]}>
          Explore
        </ThemedText>

        <ThemedView style={styles.card}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Nhập nội dung
          </ThemedText>

          <TextInput
            placeholder="Nhập nội dung..."
            placeholderTextColor="#9AA4B2"
            value={content}
            onChangeText={setContent}
            style={styles.input}
            multiline
          />

          <View style={styles.controlsRow}>
            <ThemedText style={styles.countText}>{content.length} ký tự</ThemedText>
            <TouchableOpacity onPress={() => setContent('')} style={styles.clearButton} activeOpacity={0.7}>
              <ThemedText style={styles.clearText}>Xóa</ThemedText>
            </TouchableOpacity>
          </View>

          <ThemedText type="defaultSemiBold" style={styles.previewLabel}>
            Xem trước
          </ThemedText>
          <ThemedView style={styles.previewBox}>
            <ThemedText style={[styles.previewText, content.trim().length === 0 && styles.previewPlaceholder]}>
              {content.trim().length > 0 ? content : 'Chưa có nội dung'}
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#9AA4B2',
    bottom: -80,
    left: -20,
    position: 'absolute',
  },
  outer: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 24,
  },
  title: {
    fontSize: 28,
    marginBottom: 12,
  },
  card: {
    backgroundColor: Platform.select({ ios: 'white', android: '#fff' }),
    borderRadius: 12,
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
  input: {
    borderWidth: 1,
    borderColor: '#E3E8EE',
    padding: 12,
    borderRadius: 10,
    minHeight: 80,
    textAlignVertical: 'top',
    backgroundColor: '#FBFDFF',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  countText: {
    fontSize: 12,
    color: '#6B7280',
  },
  clearButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#EFEFF1',
  },
  clearText: {
    fontSize: 13,
    color: '#333',
  },
  previewLabel: {
    marginTop: 12,
    marginBottom: 8,
    fontSize: 14,
    color: '#2F3A45',
  },
  previewBox: {
    borderRadius: 10,
    padding: 12,
    minHeight: 80,
    backgroundColor: '#FAFBFC',
    borderWidth: 1,
    borderColor: '#EEF2F6',
  },
  previewText: {
    fontSize: 15,
    color: '#111827',
  },
  previewPlaceholder: {
    fontStyle: 'italic',
    color: '#9AA4B2',
  },
});
