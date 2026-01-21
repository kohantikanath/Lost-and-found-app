import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { fetchItems } from '../services/api';
import ItemCard from '../components/ItemCard';
import { useAuth } from '../context/AuthContext';


type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { user, logout } = useAuth();
  const [items, setItems] = useState([]);

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // all, found, lost

  const loadItems = async () => {
    setLoading(true);
    try {
      const type = activeFilter === 'all' ? undefined : activeFilter;
      const data = await fetchItems(type, undefined, search);
      setItems(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, [activeFilter]);

  // Debounce search could be added here, for now simpler on submit or generic
  // Let's reload on search submit
  const handleSearch = () => {
    loadItems();
  };

  const renderFilter = (label: string, value: string) => (
    <TouchableOpacity
      onPress={() => setActiveFilter(value)}
      className={`px-4 py-2 rounded-full mr-2 ${activeFilter === value ? 'bg-blue-600' : 'bg-gray-200'}`}
    >
      <Text className={`${activeFilter === value ? 'text-white' : 'text-gray-700'} font-medium`}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="p-4 bg-white shadow-sm z-10">
        <View className="flex-row justify-between items-start mb-2">
            <View>
                <Text className="text-gray-500 text-sm">Welcome back,</Text>
                <Text className="text-xl font-bold text-gray-900">{user?.name || 'User'}</Text>
            </View>
            <TouchableOpacity 
                onPress={logout}
                className="bg-gray-100 px-3 py-1.5 rounded-md"
            >
                <Text className="text-red-600 font-medium text-xs">Logout</Text>
            </TouchableOpacity>
        </View>
        <Text className="text-2xl font-bold text-blue-600 mb-4">Campus Lost & Found</Text>

        
        {/* Search Bar */}
        <View className="flex-row items-center bg-gray-100 rounded-lg px-3 py-2 mb-4">
          <TextInput
            className="flex-1 text-base text-gray-800"
            placeholder="Search items..."
            value={search}
            onChangeText={setSearch}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
        </View>

        {/* Filters */}
        <View className="flex-row">
            {renderFilter('All', 'all')}
            {renderFilter('Found', 'found')}
            {renderFilter('Lost', 'lost')}
        </View>
      </View>

      {loading ? (
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#2563EB" />
        </View>
      ) : (
        <FlatList
          data={items}
          renderItem={({ item }) => (
            <ItemCard 
              item={item} 
              onPress={() => navigation.navigate('ItemDetail', { itemId: item._id })} 
            />
          )}
          keyExtractor={(item: any) => item._id}
          contentContainerStyle={{ padding: 16 }}
          refreshing={loading}
          onRefresh={loadItems}
          ListEmptyComponent={
            <View className="flex-1 items-center justify-center py-20">
              <Text className="text-gray-500 text-lg">No items found</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
};

export default HomeScreen;
