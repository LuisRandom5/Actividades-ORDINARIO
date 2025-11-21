import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuth } from '../AuthContext';
import { colors, globalStyles } from '../styles';

const LoginScreen = () => {
  const { login } = useAuth();

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Bienvenido a Mi App</Text>
      <Text style={globalStyles.subtitle}>
        Presiona el botón para simular un inicio de sesión y acceder a la aplicación.
      </Text>
      <TouchableOpacity
        style={globalStyles.button}
        onPress={() => login('mi-token-falso-123')}
      >
        <Text style={globalStyles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;
