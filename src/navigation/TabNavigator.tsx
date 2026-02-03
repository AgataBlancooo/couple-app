import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

import StartScreen from '../screens/StartScreen';
import DatyScreen from '../screens/DatyScreen';
import RandkiScreen from '../screens/RandkiScreen';
import ZdjeciaScreen from '../screens/ZdjeciaScreen';
import ListaScreen from '../screens/ListaScreen';

const Tab = createBottomTabNavigator();

const TAB_ICONS: Record<string, string> = {
  Start: 'home',
  Daty: 'heart',
  Randki: 'gift',
  'Zdjęcia': 'image',
  Lista: 'list',
};

export default function TabNavigator() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'android' ? 10 : 0);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          const iconBase = TAB_ICONS[route.name] || 'ellipse';
          const iconName = focused ? iconBase : `${iconBase}-outline`;
          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.neonPink,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle: {
          backgroundColor: COLORS.background,
          borderTopColor: 'rgba(255,20,147,0.15)',
          borderTopWidth: 1,
          height: 60 + bottomPadding,
          paddingBottom: 8 + bottomPadding,
          paddingTop: 4,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      })}
    >
      <Tab.Screen name="Start" component={StartScreen} />
      <Tab.Screen name="Daty" component={DatyScreen} />
      <Tab.Screen name="Randki" component={RandkiScreen} />
      <Tab.Screen name="Zdjęcia" component={ZdjeciaScreen} />
      <Tab.Screen name="Lista" component={ListaScreen} />
    </Tab.Navigator>
  );
}
