import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../context/AuthContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      await login({ email, password });
    } catch (error: any) {
      console.log("Login Error Status:", error.response?.status);
      console.log("Login Error Message:", error.response?.data?.message);
      
      const status = error.response?.status;
      const message = error.response?.data?.message || 'Failed to login';
      
      if (status === 404 || message === 'User not found') {
        Alert.alert(
          'Not Signed Up',
          'We couldn\'t find an account with this email. Would you like to sign up?',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Sign Up', onPress: () => navigation.navigate('Signup') }
          ]
        );
      } else {
        Alert.alert('Login Failed', message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-dark">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>
          <View className="mb-10 items-center">
            <Text className="text-4xl font-bold text-primary mb-2">Campus</Text>
            <Text className="text-3xl font-semibold text-white">Lost & Found</Text>
          </View>

          <Text className="text-2xl font-bold text-white mb-2">Welcome Back</Text>
          <Text className="text-gray-400 mb-8">Please sign in to continue</Text>

          <View className="space-y-4">
            <View>
              <Text className="text-gray-300 font-medium mb-1 ml-1">Email</Text>
              <TextInput 
                className="bg-card border border-gray-700 rounded-xl px-4 py-3 text-white"
                placeholder="Enter your email"
                placeholderTextColor="#6B7280"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <View className="mt-4">
              <Text className="text-gray-300 font-medium mb-1 ml-1">Password</Text>
              <TextInput 
                className="bg-card border border-gray-700 rounded-xl px-4 py-3 text-white"
                placeholder="Enter your password"
                placeholderTextColor="#6B7280"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <TouchableOpacity 
              className="bg-secondary py-4 rounded-xl mt-6 shadow-lg shadow-orange-500/20"
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white text-center font-bold text-lg">Sign In</Text>
              )}
            </TouchableOpacity>

            <View className="flex-row justify-center mt-6">
              <Text className="text-gray-400">Don't have an account? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                <Text className="text-primary font-bold">Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginScreen;
