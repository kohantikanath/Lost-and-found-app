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
      <View className="flex-1 justify-center items-center bg-dark">
        <ActivityIndicator size="large" color="#3AC9FA" />
      </View>
    );
  }

  if (!item) {
    return (
      <View className="flex-1 justify-center items-center bg-dark">
        <Text className="text-red-500">Item not found</Text>
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-dark" edges={['bottom', 'left', 'right']}>
      <ScrollView>
        {item.imageUrl ? (
            <Image 
                source={{ uri: item.imageUrl }} 
                className="w-full h-80 object-cover bg-card" 
            />
        ) : (
             <View className="w-full h-80 bg-card justify-center items-center">
                 <Text className="text-gray-500">No Image</Text>
             </View>
        )}
        
        <View className="p-6 -mt-6 bg-dark rounded-t-3xl h-full">
            <View className="flex-row justify-between items-start mb-2 mt-2">
                 <Text className="text-2xl font-bold text-white flex-1 mr-4">{item.title}</Text>
                 <View className={`px-3 py-1 rounded-full ${item.type === 'found' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                    <Text className={`${item.type === 'found' ? 'text-green-400' : 'text-red-400'} font-bold uppercase text-xs`}>{item.type}</Text>
                </View>
            </View>

            <Text className="text-primary font-medium text-lg mb-6">{item.category}</Text>

            <View className="bg-card rounded-2xl p-4 mb-6 border border-gray-800">
                <View className="flex-row mb-4 items-center">
                    <Text className="text-gray-500 w-8">📍</Text>
                    <View>
                        <Text className="text-gray-500 text-xs">Location</Text>
                        <Text className="text-white font-medium">{item.location}</Text>
                    </View>
                </View>
                <View className="flex-row mb-4 items-center">
                    <Text className="text-gray-500 w-8">📅</Text>
                    <View>
                         <Text className="text-gray-500 text-xs">Date</Text>
                         <Text className="text-white font-medium">{new Date(item.date).toLocaleDateString()} at {new Date(item.date).toLocaleTimeString()}</Text>
                    </View>
                </View>
                <View className="flex-row items-center">
                    <Text className="text-gray-500 w-8">📞</Text>
                    <View>
                        <Text className="text-gray-500 text-xs">Contact</Text>
                        <Text className="text-white font-medium">{item.contactInfo || 'Not provided'}</Text>
                    </View>
                </View>
            </View>

            <View className="mb-8">
                <Text className="text-white font-bold mb-2 text-lg">Description</Text>
                <Text className="text-gray-400 leading-6">{item.description || 'No description provided.'}</Text>
            </View>

            <View className="bg-orange-900/20 p-4 rounded-xl border border-orange-500/20 mb-8">
                <Text className="text-orange-400 text-sm">
                    ⚠️ Disclaimer: Item handover happens offline at the mentioned location. Please verify ownership before claiming.
                </Text>
            </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ItemDetailScreen;
