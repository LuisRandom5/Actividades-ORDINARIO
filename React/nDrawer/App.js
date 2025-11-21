import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DrawerContent from './DrawerContent';
import { globalStyles, colors, DRAWER_WIDTH } from './styles';

export default function App() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;

  const openDrawer = () => {
    setIsDrawerOpen(true);
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(slideAnim, {
      toValue: -DRAWER_WIDTH,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setIsDrawerOpen(false));
  };

  return (
    <View style={globalStyles.container}>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={{ flex: 1 }}>
        <TouchableOpacity style={globalStyles.headerButton} onPress={openDrawer}>
          <Ionicons name="menu" size={32} color={colors.primary} />
        </TouchableOpacity>

        <View style={globalStyles.mainContent}>
          <Text style={globalStyles.title}>Bienvenido</Text>
          <Text style={globalStyles.subtitle}>Usa el menú para navegar</Text>
        </View>

        {isDrawerOpen && (
          <TouchableOpacity
            style={globalStyles.overlay}
            activeOpacity={1}
            onPress={closeDrawer}
          />
        )}

        <Animated.View style={{ transform: [{ translateX: slideAnim }] }}>
          <DrawerContent onClose={closeDrawer} />
        </Animated.View>
      </SafeAreaView>
    </View>
  );
}
