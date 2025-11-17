import React, { useState } from 'react';
import { Platform, StyleSheet, TextInput, TouchableOpacity, View, ActivityIndicator } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function WeatherScreen() {
  const [city, setCity] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [temperature, setTemperature] = useState<number | null>(null);
  const [windspeed, setWindspeed] = useState<number | null>(null);
  const [locationName, setLocationName] = useState<string | null>(null);

  const fetchWeather = async () => {
    setError(null);
    setTemperature(null);
    setWindspeed(null);
    setLocationName(null);

    const q = city.trim();
    if (!q) {
      setError('Vui lòng nhập tên thành phố.');
      return;
    }

    setLoading(true);
    try {
      // 1) Geocoding: lấy lat/lon từ Open-Meteo geocoding API
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1`);
      if (!geoRes.ok) throw new Error('Lỗi khi truy vấn geocoding.');
      const geoJson = await geoRes.json();
      const first = geoJson?.results?.[0];
      if (!first) {
        setError('Không tìm thấy thành phố.');
        setLoading(false);
        return;
      }

      const { latitude, longitude, name, country, admin1 } = first;
      setLocationName([name, admin1, country].filter(Boolean).join(', '));

      // 2) Weather: lấy current weather từ Open-Meteo
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      if (!weatherRes.ok) throw new Error('Lỗi khi truy vấn thời tiết.');
      const weatherJson = await weatherRes.json();
      const cw = weatherJson?.current_weather;
      if (!cw) {
        setError('Không có dữ liệu thời tiết hiện tại.');
        setLoading(false);
        return;
      }

      // current_weather: temperature (°C), windspeed (m/s)
      setTemperature(typeof cw.temperature === 'number' ? cw.temperature : null);
      setWindspeed(typeof cw.windspeed === 'number' ? cw.windspeed : null);
    } catch (e: any) {
      setError(e?.message ?? 'Có lỗi xảy ra.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#E8F0FE', dark: '#1E1E1E' }}
      headerImage={
        <IconSymbol
          size={240}
          color="#60A5FA"
          name="cloud.sun"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.outer}>
        <ThemedText type="title" style={[styles.title, { fontFamily: Fonts.rounded }]}>
          Weather App
        </ThemedText>

        <ThemedView style={styles.card}>
          <ThemedText type="defaultSemiBold" style={styles.label}>
            Tên thành phố
          </ThemedText>

          <TextInput
            placeholder="Nhập tên thành phố..."
            placeholderTextColor="#9AA4B2"
            value={city}
            onChangeText={setCity}
            style={styles.input}
            returnKeyType="search"
            onSubmitEditing={fetchWeather}
          />

          <TouchableOpacity style={styles.primaryButton} onPress={fetchWeather} activeOpacity={0.85}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <ThemedText style={styles.primaryButtonText}>Xem thời tiết</ThemedText>
            )}
          </TouchableOpacity>

          {loading && !temperature && (
            <ThemedText style={styles.infoText}>Đang tải...</ThemedText>
          )}

          {error ? (
            <ThemedText style={styles.errorText}>{error}</ThemedText>
          ) : temperature !== null ? (
            <View style={styles.resultBox}>
              <ThemedText type="defaultSemiBold" style={styles.resultLocation}>
                {locationName}
              </ThemedText>
              <ThemedText style={styles.resultText}>Nhiệt độ hiện tại: <ThemedText style={styles.resultValue}>{temperature}°C</ThemedText></ThemedText>
              <ThemedText style={styles.resultText}>Tốc độ gió: <ThemedText style={styles.resultValue}>{windspeed} m/s</ThemedText></ThemedText>
            </View>
          ) : null}
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#60A5FA',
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
    marginBottom: 8,
    color: '#2F3A45',
  },
  input: {
    borderWidth: 1,
    borderColor: '#E6EEF9',
    padding: 12,
    borderRadius: 10,
    minHeight: 48,
    backgroundColor: '#FBFEFF',
    marginBottom: 12,
  },
  primaryButton: {
    backgroundColor: '#0EA5E9',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  infoText: {
    color: '#6B7280',
    fontSize: 13,
  },
  errorText: {
    color: '#DC2626',
    marginTop: 8,
    fontSize: 13,
  },
  resultBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#F8FAFF',
    borderWidth: 1,
    borderColor: '#E6EEF9',
  },
  resultLocation: {
    fontSize: 16,
    marginBottom: 8,
    color: '#0F172A',
  },
  resultText: {
    fontSize: 15,
    color: '#334155',
    marginBottom: 4,
  },
  resultValue: {
    fontWeight: '700',
    color: '#0F172A',
  },
});