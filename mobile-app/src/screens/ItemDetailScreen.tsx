import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView, ActivityIndicator, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { fetchItemById } from '../services/api';

type Props = NativeStackScreenProps<RootStackParamList, 'ItemDetail'>;

const ItemDetailScreen = ({ route, navigation }: Props) => {
  const { itemId } = route.params;
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadItemDetails();
  }, [itemId]);

  const loadItemDetails = async () => {
    try {
      const data = await fetchItemById(itemId);
      setItem(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  if (!item) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <Text className="text-red-500">Item not found</Text>
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white" edges={['bottom', 'left', 'right']}>
      <ScrollView>
        {item.imageUrl ? (
            <Image 
                source={{ uri: item.imageUrl }} 
                className="w-full h-72 object-cover bg-gray-200" 
            />
        ) : (
             <View className="w-full h-72 bg-gray-200 justify-center items-center">
                 <Text className="text-gray-400">No Image</Text>
             </View>
        )}
        
        <View className="p-5">
            <View className="flex-row justify-between items-start mb-2">
                 <Text className="text-2xl font-bold text-gray-900 flex-1">{item.title}</Text>
                 <View className={`px-3 py-1 rounded-full ${item.type === 'found' ? 'bg-green-100' : 'bg-red-100'}`}>
                    <Text className={`${item.type === 'found' ? 'text-green-700' : 'text-red-700'} font-bold uppercase`}>{item.type}</Text>
                </View>
            </View>

            <Text className="text-blue-600 font-medium text-lg mb-4">{item.category}</Text>

            <View className="border-t border-gray-100 py-4">
                <View className="flex-row mb-3">
                    <Text className="text-gray-500 w-24">Location</Text>
                    <Text className="text-gray-800 font-medium flex-1">{item.location}</Text>
                </View>
                <View className="flex-row mb-3">
                    <Text className="text-gray-500 w-24">Date</Text>
                    <Text className="text-gray-800 font-medium flex-1">{new Date(item.date).toLocaleDateString()} {new Date(item.date).toLocaleTimeString()}</Text>
                </View>
                <View className="flex-row mb-3">
                    <Text className="text-gray-500 w-24">Contact</Text>
                    <Text className="text-gray-800 font-medium flex-1">{item.contactInfo || 'Not provided'}</Text>
                </View>
            </View>

            <View className="mb-6">
                <Text className="text-gray-900 font-bold mb-2">Description</Text>
                <Text className="text-gray-600 leading-6">{item.description || 'No description provided.'}</Text>
            </View>

            <View className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                <Text className="text-yellow-800 text-sm">
                    ⚠️ Disclaimer: Item handover happens offline at the mentioned location. Please verify ownership before claiming.
                </Text>
            </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ItemDetailScreen;
