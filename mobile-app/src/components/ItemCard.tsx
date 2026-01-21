import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';

interface ItemProps {
  item: {
    _id: string;
    title: string;
    category: string;
    location: string;
    date: string;
    imageUrl?: string;
    type: string;
  };
  onPress: () => void;
}

const ItemCard = ({ item, onPress }: ItemProps) => {
  return (
    <TouchableOpacity onPress={onPress} className="bg-white rounded-lg shadow-md mb-4 overflow-hidden border border-gray-100">
      {item.imageUrl && (
        <Image 
          source={{ uri: item.imageUrl }} 
          className="w-full h-40 object-cover" 
        />
      )}
      <View className="p-4">
        <View className="flex-row justify-between items-center">
            <Text className="text-lg font-bold text-gray-800">{item.title}</Text>
            <View className={`px-2 py-1 rounded-full ${item.type === 'found' ? 'bg-green-100' : 'bg-red-100'}`}>
                <Text className={`${item.type === 'found' ? 'text-green-700' : 'text-red-700'} text-xs font-medium uppercase`}>{item.type}</Text>
            </View>
        </View>
        
        <Text className="text-sm text-gray-500 mt-1">{item.category}</Text>
        
        <View className="mt-2 flex-row items-center">
             <Text className="text-xs text-gray-400">📍 {item.location}</Text>
             <Text className="text-xs text-gray-400 ml-3">📅 {new Date(item.date).toLocaleDateString()}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ItemCard;
