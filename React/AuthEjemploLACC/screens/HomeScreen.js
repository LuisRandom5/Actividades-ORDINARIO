import React, { useLayoutEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '../AuthContext';
import { colors, globalStyles } from '../styles';

const HomeScreen = ({ navigation }) => {
  const { logout, userToken } = useAuth();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={logout}
        >
          <Text style={styles.logoutButtonText}>Salir</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, logout]);

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>¡Bienvenido!</Text>
      <Text style={globalStyles.subtitle}>Has iniciado sesión correctamente.</Text>
      <View style={styles.tokenContainer}>
        <Text style={styles.tokenLabel}>Tu token de sesión es:</Text>
        <Text style={styles.token}>{userToken}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  logoutButton: {
    marginRight: 10,
    backgroundColor: colors.primary,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  logoutButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  tokenContainer: {
    marginTop: 30,
    padding: 20,
    borderRadius: 8,
    backgroundColor: '#f1f1f1',
    alignItems: 'center',
    width: '100%',
  },
  tokenLabel: {
    fontSize: 14,
    color: colors.secondary,
    marginBottom: 10,
  },
  token: {
    fontSize: 12,
    color: colors.darkText,
    fontFamily: 'monospace',
  },
});

export default HomeScreen;
