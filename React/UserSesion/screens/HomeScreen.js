import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useAuth } from '../moduloApp/AuthContext';
import { globalStyles } from '../styles';

const HomeScreen = () => {
  const { logout, userToken } = useAuth();

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>¡Bienvenido!</Text>
      <Text style={globalStyles.subtitle}>Sesión iniciada correctamente.</Text>
      <Text>Tu token es: {userToken}</Text>
      <TouchableOpacity
        style={[globalStyles.button, { marginTop: 20 }]}
        onPress={logout}
      >
        <Text style={globalStyles.buttonText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;
