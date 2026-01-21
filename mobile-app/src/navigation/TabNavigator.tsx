import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import ReportScreen from '../screens/ReportScreen';
import MyItemsScreen from '../screens/MyItemsScreen';
import { TabParamList } from '../types/navigation';
// import { Ionicons } from '@expo/vector-icons'; // You might want icons later

const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        // tabBarIcon: ({ focused, color, size }) => { ... } // Add icons here
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Found Items' }} />
      <Tab.Screen name="Report" component={ReportScreen} options={{ title: 'Report' }} />
      <Tab.Screen name="MyItems" component={MyItemsScreen} options={{ title: 'My Items' }} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
