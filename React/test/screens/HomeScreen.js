import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, globalStyles } from '../styles';

const HomeScreen = ({ navigation }) => {
  const currentDate = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <SafeAreaView style={globalStyles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={globalStyles.title}>¡Bienvenido!</Text>
          <Text style={styles.date}>{currentDate}</Text>
        </View>

        <View style={styles.cardContainer}>
          <TouchableOpacity
            style={[globalStyles.card, styles.notesCard]}
            onPress={() => navigation.navigate('Notes')}
          >
            <Ionicons name="journal-outline" size={40} color={colors.notes} />
            <Text style={styles.cardTitle}>Notas</Text>
            <Text style={styles.cardDescription}>
              Guarda tus pensamientos e ideas importantes
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[globalStyles.card, styles.weatherCard]}
            onPress={() => navigation.navigate('Weather')}
          >
            <Ionicons name="cloudy-night-outline" size={40} color={colors.weather} />
            <Text style={styles.cardTitle}>Clima</Text>
            <Text style={styles.cardDescription}>
              Consulta el pronóstico del tiempo
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[globalStyles.card, styles.calendarCard]}
            onPress={() => navigation.navigate('Calendar')}
          >
            <Ionicons name="calendar-outline" size={40} color={colors.calendar} />
            <Text style={styles.cardTitle}>Calendario</Text>
            <Text style={styles.cardDescription}>
              Organiza tus eventos y recordatorios
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    padding: 20,
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  date: {
    fontSize: 16,
    color: colors.lightText,
    textTransform: 'capitalize',
  },
  cardContainer: {
    gap: 20,
  },
  notesCard: {
    borderLeftWidth: 4,
    borderLeftColor: colors.notes,
  },
  weatherCard: {
    borderLeftWidth: 4,
    borderLeftColor: colors.weather,
  },
  calendarCard: {
    borderLeftWidth: 4,
    borderLeftColor: colors.calendar,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.darkText,
    marginBottom: 8,
    marginTop: 12,
  },
  cardDescription: {
    fontSize: 14,
    color: colors.lightText,
    lineHeight: 20,
  },
});

export default HomeScreen;
