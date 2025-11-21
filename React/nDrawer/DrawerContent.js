import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { globalStyles, colors } from './styles';

const menuItems = [
  { name: 'Perfil', icon: 'person-circle-outline' },
  { name: 'Faltas', icon: 'close-circle-outline' },
  { name: 'Calificaciones', icon: 'school-outline' },
  { name: 'Horario', icon: 'calendar-outline' },
];

const DrawerContent = ({ onClose }) => {
  return (
    <TouchableOpacity activeOpacity={1} style={globalStyles.drawerContainer}>
      <SafeAreaView>
        <View style={globalStyles.drawerHeader}>
          <Ionicons name="menu" size={24} color={colors.white} />
          <Text style={globalStyles.drawerHeaderText}>Menú Principal</Text>
        </View>
        {menuItems.map((item) => (
          <TouchableOpacity key={item.name} style={globalStyles.menuItem} onPress={onClose}>
            <Ionicons name={item.icon} size={22} color={colors.primary} />
            <Text style={globalStyles.menuItemText}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </SafeAreaView>
    </TouchableOpacity>
  );
};

export default DrawerContent;
