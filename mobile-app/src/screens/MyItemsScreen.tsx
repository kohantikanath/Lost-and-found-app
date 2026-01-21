import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, ActivityIndicator, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { fetchItems, deleteItem } from '../services/api';
import ItemCard from '../components/ItemCard';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const MyItemsScreen = () => {
    const navigation = useNavigation<NavigationProp>();
    const [items, setItems] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const loadMyItems = async () => {
        setLoading(true);
        try {
            // Get local IDs
            const myItemsJson = await AsyncStorage.getItem('myItems');
            const myItemIds: string[] = myItemsJson ? JSON.parse(myItemsJson) : [];

            if (myItemIds.length === 0) {
                setItems([]);
                setLoading(false);
                return;
            }

            // Fetch all and filter (Simplified for now)
            const allItems = await fetchItems();
            const filteredItems = allItems.filter((item: any) => myItemIds.includes(item._id));
            setItems(filteredItems);

        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadMyItems();
        }, [])
    );

    const handleDelete = (id: string) => {
        Alert.alert(
            "Delete Item",
            "Are you sure you want to delete this item?",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Delete", style: "destructive", onPress: async () => {
                    try {
                        await deleteItem(id);
                        // Update local storage
                        const myItemsJson = await AsyncStorage.getItem('myItems');
                        let myItemIds: string[] = myItemsJson ? JSON.parse(myItemsJson) : [];
                        myItemIds = myItemIds.filter(itemId => itemId !== id);
                        await AsyncStorage.setItem('myItems', JSON.stringify(myItemIds));
                        
                        // Refresh list
                        loadMyItems();
                    } catch (error) {
                        Alert.alert("Error", "Failed to delete item");
                    }
                }}
            ]
        );
    };

    const renderItem = ({ item }: { item: any }) => (
        <View>
            <ItemCard 
                item={item} 
                onPress={() => navigation.navigate('ItemDetail', { itemId: item._id })} 
            />
            <TouchableOpacity 
                onPress={() => handleDelete(item._id)}
                className="bg-red-500 py-2 rounded-md mb-4 -mt-2 mx-1"
            >
                <Text className="text-white text-center font-bold">Delete</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView className="flex-1 bg-gray-50">
             <View className="p-4 bg-white shadow-sm z-10 mb-2">
                <Text className="text-2xl font-bold text-gray-900">My Items</Text>
            </View>

            {loading ? (
                <View className="flex-1 justify-center items-center">
                    <ActivityIndicator size="large" color="#2563EB" />
                </View>
            ) : (
                <FlatList
                    data={items}
                    renderItem={renderItem}
                    keyExtractor={(item: any) => item._id}
                    contentContainerStyle={{ padding: 16 }}
                    ListEmptyComponent={
                        <View className="flex-1 items-center justify-center py-20">
                            <Text className="text-gray-500 text-lg">You haven't reported any items yet.</Text>
                        </View>
                    }
                />
            )}
        </SafeAreaView>
    );
};

export default MyItemsScreen;
