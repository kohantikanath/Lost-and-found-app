import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, ActivityIndicator } from 'react-native';
import TabNavigator from './TabNavigator';
import ItemDetailScreen from '../screens/ItemDetailScreen';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import { RootStackParamList } from '../types/navigation';
import { useAuth } from '../context/AuthContext';

const Stack = createNativeStackNavigator<RootStackParamList>();

const MainNavigator = () => {
  const { user, token, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1A0D0A' }}>
        <ActivityIndicator size="large" color="#3AC9FA" />
      </View>
    );
  }

  return (
    <Stack.Navigator>
      {!user || !token ? (
        // Auth Stack
        <>
          <Stack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="Signup" 
            component={SignupScreen} 
            options={{ headerShown: false }} 
          />
        </>
      ) : (
        // App Stack
        <>
          <Stack.Screen 
            name="MainTabs" 
            component={TabNavigator} 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="ItemDetail" 
            component={ItemDetailScreen} 
            options={{ 
                title: 'Item Details',
                headerStyle: {
                    backgroundColor: '#1A0D0A',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
                headerShadowVisible: false, // Clean look
            }} 
          />
        </>
      )}
    </Stack.Navigator>
  );
};

export default MainNavigator;

