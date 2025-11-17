import React, { useState } from 'react';
import { Platform, StyleSheet, TouchableOpacity, View } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function ClickCounterScreen() {
  const [count, setCount] = useState<number>(0);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#F0F4F8', dark: '#1E1E1E' }}
      headerImage={
        <IconSymbol
          size={260}
          color="#9AA4B2"
          name="cursor.click"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.outer}>
        <ThemedText type="title" style={[styles.title, { fontFamily: Fonts.rounded }]}>
          Click Counter
        </ThemedText>

        <ThemedView style={styles.card}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Ứng dụng đếm số lần nhấn
          </ThemedText>

          <View style={styles.counterRow}>
            <ThemedText style={styles.counterText}>Bạn đã nhấn: </ThemedText>
            <ThemedText style={styles.counterNumber}>{count} lần</ThemedText>
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => setCount(prev => prev + 1)}
            activeOpacity={0.8}>
            <ThemedText style={styles.primaryButtonText}>Nhấn tôi</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.ghostButton}
            onPress={() => setCount(0)}
            activeOpacity={0.8}>
            <ThemedText style={styles.ghostButtonText}>Đặt lại</ThemedText>
          </TouchableOpacity>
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
    padding: 16,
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
    marginBottom: 12,
    color: '#2F3A45',
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  counterText: {
    fontSize: 16,
    color: '#4B5563',
  },
  counterNumber: {
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 6,
    color: '#111827',
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  ghostButton: {
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  ghostButtonText: {
    color: '#374151',
    fontSize: 14,
  },
});