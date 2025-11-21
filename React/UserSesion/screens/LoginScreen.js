import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useAuth } from '../moduloApp/AuthContext';
import { globalStyles } from '../styles';

const LoginScreen = () => {
  const { login } = useAuth();

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Inicio de Sesión</Text>
      <Text style={globalStyles.subtitle}>
        Simula un inicio de sesión para continuar
      </Text>
      <TouchableOpacity
        style={globalStyles.button}
        onPress={() => login('fake-user-token')}
      >
        <Text style={globalStyles.buttonText}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;
