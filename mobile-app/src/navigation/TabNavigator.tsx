import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import HomeScreen from '../screens/HomeScreen';
import ReportScreen from '../screens/ReportScreen';
import MyItemsScreen from '../screens/MyItemsScreen';
import { TabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator = () => {
  const insets = useSafeAreaInsets();
  
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
            position: 'absolute',
            bottom: 25,
            left: 20,
            right: 20,
            backgroundColor: '#2A1D1A', // Card color for contrast
            borderRadius: 15,
            height: 60,
            borderTopWidth: 0,
            elevation: 0,
            shadowOpacity: 0,
            shadowOffset: { width: 0, height: 0 },
            shadowRadius: 0,
            shadowColor: 'transparent',
            paddingBottom: 0, // Remove padding to center icons
            paddingTop: 0, // Remove padding to center icons
            justifyContent: 'center',
            alignItems: 'center',
        },
        tabBarActiveTintColor: '#3AC9FA',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ 
            title: 'Found Items',
            tabBarLabel: 'Home',
            tabBarIcon: ({ color, size }) => (
                <Text style={{ color, fontSize: size }}>🏠</Text>
            )
        }} 
      />
      <Tab.Screen 
        name="Report" 
        component={ReportScreen} 
        options={{ 
            title: 'Report',
            tabBarLabel: 'Report',
            tabBarIcon: ({ color, size }) => (
                <Text style={{ color, fontSize: size }}>📝</Text>
            )
        }} 
      />
      <Tab.Screen 
        name="MyItems" 
        component={MyItemsScreen} 
        options={{ 
            title: 'My Items',
            tabBarLabel: 'My Items',
            tabBarIcon: ({ color, size }) => (
                <Text style={{ color, fontSize: size }}>👤</Text>
            )
        }} 
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
