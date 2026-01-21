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
    <TouchableOpacity onPress={onPress} className="bg-card rounded-2xl mb-4 overflow-hidden shadow-sm w-[48%]">
      {item.imageUrl && (
        <Image 
          source={{ uri: item.imageUrl }} 
          className="w-full h-40 object-cover" 
        />
      )}
      <View className="p-4">
        <View className="flex-row justify-between items-start">
            <View className="flex-1 mr-2">
                <Text className="text-lg font-bold text-white mb-1" numberOfLines={1}>{item.title}</Text>
                <Text className="text-sm text-gray-400" numberOfLines={1}>{item.category}</Text>
            </View>
            <View className={`px-2 py-1 rounded-full ${item.type === 'found' ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
                <Text className={`${item.type === 'found' ? 'text-green-400' : 'text-red-400'} text-[10px] font-bold uppercase`}>{item.type}</Text>
            </View>
        </View>
        
        <View className="mt-3 space-y-1">
             <View className="flex-row items-center">
                <Text className="text-secondary text-xs mr-1 w-4 text-center">📍</Text>
                <Text className="text-gray-400 text-xs flex-1" numberOfLines={1}>{item.location}</Text>
             </View>
             <View className="flex-row items-center">
                <Text className="text-secondary text-xs mr-1 w-4 text-center">📅</Text>
                <Text className="text-gray-400 text-xs">{new Date(item.date).toLocaleDateString()}</Text>
             </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ItemCard;
