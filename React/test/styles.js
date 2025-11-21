import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#2563eb',
  white: '#fff',
  background: '#f1f5f9',
  darkText: '#1e293b',
  lightText: '#64748b',
  notes: '#f59e0b',
  weather: '#06b6d4',
  calendar: '#10b981',
  danger: '#ef4444',
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.darkText,
  },
  subtitle: {
    fontSize: 16,
    color: colors.lightText,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
