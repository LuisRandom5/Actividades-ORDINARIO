import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, globalStyles } from '../styles';

const WeatherScreen = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchWeather = () => {
    setLoading(true);
    setTimeout(() => {
      setWeatherData({
        city: 'Veracruz, México',
        temperature: 28,
        condition: 'Parcialmente nublado',
        humidity: 65,
        windSpeed: 12,
        uvIndex: 6,
        forecast: [
          { day: 'Hoy', high: 28, low: 22, condition: 'partly-sunny-outline' },
          { day: 'Mañana', high: 30, low: 24, condition: 'sunny-outline' },
          { day: 'Miércoles', high: 26, low: 20, condition: 'rainy-outline' },
          { day: 'Jueves', high: 29, low: 23, condition: 'sunny-outline' },
          { day: 'Viernes', high: 27, low: 21, condition: 'partly-sunny-outline' },
        ]
      });
      setLoading(false);
    }, 1500);
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={globalStyles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.weather} />
          <Text style={styles.loadingText}>Cargando información del clima...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={globalStyles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity onPress={fetchWeather} style={styles.refreshButton}>
          <Ionicons name="refresh-outline" size={24} color={colors.white} />
        </TouchableOpacity>
        <View style={styles.currentWeather}>
          <Text style={styles.cityName}>{weatherData.city}</Text>
          <Text style={styles.temperature}>{weatherData.temperature}°C</Text>
          <Text style={styles.condition}>{weatherData.condition}</Text>
          <Ionicons name="partly-sunny-outline" size={60} color={colors.white} />
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.sectionTitle}>Detalles del clima</Text>

          <View style={styles.detailsGrid}>
            <View style={globalStyles.card}>
              <Ionicons name="water-outline" size={24} color={colors.weather} />
              <Text style={styles.detailLabel}>Humedad</Text>
              <Text style={styles.detailValue}>{weatherData.humidity}%</Text>
            </View>

            <View style={globalStyles.card}>
              <Ionicons name="leaf-outline" size={24} color={colors.weather} />
              <Text style={styles.detailLabel}>Viento</Text>
              <Text style={styles.detailValue}>{weatherData.windSpeed} km/h</Text>
            </View>

            <View style={globalStyles.card}>
              <Ionicons name="sunny-outline" size={24} color={colors.weather} />
              <Text style={styles.detailLabel}>Índice UV</Text>
              <Text style={styles.detailValue}>{weatherData.uvIndex}</Text>
            </View>
          </View>
        </View>

        <View style={[globalStyles.card, styles.forecastContainer]}>
          <Text style={styles.sectionTitle}>Pronóstico de 5 días</Text>

          {weatherData.forecast.map((day, index) => (
            <View key={index} style={styles.forecastDay}>
              <Text style={styles.forecastDayName}>{day.day}</Text>
              <Ionicons name={day.condition} size={24} color={colors.weather} />
              <View style={styles.forecastTemps}>
                <Text style={styles.forecastHigh}>{day.high}°</Text>
                <Text style={styles.forecastLow}>{day.low}°</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.lightText,
  },
  scrollContent: {
    padding: 20,
  },
  refreshButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    zIndex: 1,
    backgroundColor: colors.weather,
    padding: 10,
    borderRadius: 20,
  },
  currentWeather: {
    backgroundColor: colors.weather,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
  },
  cityName: {
    fontSize: 18,
    color: colors.white,
    fontWeight: '500',
    marginBottom: 10,
  },
  temperature: {
    fontSize: 48,
    color: colors.white,
    fontWeight: 'bold',
  },
  condition: {
    fontSize: 16,
    color: colors.white,
    opacity: 0.9,
    marginBottom: 10,
  },
  detailsContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.darkText,
    marginBottom: 15,
  },
  detailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  detailLabel: {
    fontSize: 12,
    color: colors.lightText,
    marginBottom: 4,
    marginTop: 8,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.darkText,
  },
  forecastContainer: {
    padding: 16,
  },
  forecastDay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.background,
  },
  forecastDayName: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.darkText,
    flex: 1,
  },
  forecastTemps: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  forecastHigh: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.darkText,
  },
  forecastLow: {
    fontSize: 16,
    color: colors.lightText,
  },
});

export default WeatherScreen;
