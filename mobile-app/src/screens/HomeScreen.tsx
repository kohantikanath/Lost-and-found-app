import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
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
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Use useCallback to prevent infinite loops with useFocusEffect
  const loadItems = React.useCallback(async (overrideSearch?: string) => {
    setLoading(true);
    try {
      const type = activeFilter === 'all' ? undefined : activeFilter;
      // Use overrideSearch if provided, otherwise use current state
      const searchQuery = overrideSearch !== undefined ? overrideSearch : search;
      const data = await fetchItems(type, undefined, searchQuery);
      setItems(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [activeFilter, search]);

  // Refresh data when screen comes into focus or filter changes
  useFocusEffect(
    React.useCallback(() => {
      loadItems();
    }, [loadItems])
  );

  const handleSearch = () => {
    loadItems();
  };

  const handleSearchChange = (text: string) => {
      setSearch(text);
      if (text === '') {
          loadItems(''); // Pass empty string to override current state which might not have updated yet
      }
  };

  const renderFilter = (label: string, value: string) => (
    <TouchableOpacity
      onPress={() => setActiveFilter(value)}
      className={`px-6 py-2 rounded-full mr-3 ${activeFilter === value ? 'bg-primary' : 'bg-card'}`}
    >
      <Text className={`${activeFilter === value ? 'text-white' : 'text-gray-400'} font-medium`}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  const renderHeader = () => (
    <View className="px-4 pt-2">
        {/* Header */}
        <View className="flex-row justify-between items-center mb-4 mt-2">
            <TouchableOpacity 
                onPress={() => setShowProfileMenu(!showProfileMenu)}
                className="flex-row items-center bg-card py-2 px-3 rounded-full border border-gray-800"
            >
                <View className="w-8 h-8 rounded-full bg-gray-600 items-center justify-center mr-3">
                    <Text className="text-white font-bold">{user?.name ? user.name[0].toUpperCase() : 'U'}</Text>
                </View>
                <Text className="text-white font-bold text-sm mr-1">{user?.name || 'User'}</Text>
                <Text className="text-gray-400 text-xs ml-1">▼</Text>
            </TouchableOpacity>
        </View>

        <Text className="text-gray-400 text-lg mb-0 font-medium">Hound Items</Text>
        <Text className="text-3xl font-bold text-primary mb-5">Campus Lost & Found</Text>

        <Text className="text-white font-bold text-xl mb-3">Search items...</Text>
        
        {/* Search Bar */}
        <View className="flex-row items-center bg-card rounded-2xl px-4 py-3 mb-6 border border-gray-800">
          <Text className="text-gray-400 mr-2">🔍</Text>
          <TextInput
            className="flex-1 text-base text-white"
            placeholder="Search items..."
            placeholderTextColor="#6B7280"
            value={search}
            onChangeText={handleSearchChange}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
        </View>

        {/* Filters */}
        <View className="flex-row mb-6">
            {renderFilter('All', 'all')}
            {renderFilter('Found', 'found')}
            {renderFilter('Lost', 'lost')}
        </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-dark">
      {/* Profile Menu Modal Overlay */}
      {showProfileMenu && (
        <TouchableOpacity 
            activeOpacity={1}
            onPress={() => setShowProfileMenu(false)}
            className="absolute inset-0 z-50 flex-1 bg-black/50"
        >
            <View className="absolute top-16 left-4 right-4 bg-card rounded-2xl p-4 border border-gray-800 shadow-xl">
                <View className="flex-row items-center mb-4">
                    <View className="w-12 h-12 rounded-full bg-gray-600 items-center justify-center mr-4">
                        <Text className="text-white font-bold text-xl">{user?.name ? user.name[0].toUpperCase() : 'U'}</Text>
                    </View>
                    <View>
                        <Text className="text-white font-bold text-lg">{user?.name || 'User'}</Text>
                        <Text className="text-gray-400 text-sm">{user?.email || 'No email'}</Text>
                    </View>
                </View>
                
                <View className="h-[1px] bg-gray-800 mb-4" />
                
                <TouchableOpacity 
                    onPress={logout}
                    className="flex-row items-center justify-center bg-red-500/10 py-3 rounded-xl"
                >
                    <Text className="text-red-500 font-bold">Sign Out</Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
      )}

      {renderHeader()}

      <FlatList
          data={items}
          renderItem={({ item }) => (
            <ItemCard 
              item={item} 
              onPress={() => navigation.navigate('ItemDetail', { itemId: item._id })} 
            />
          )}
          keyExtractor={(item: any) => item._id}
          // Added more padding bottom (140) to ensure last items clear the floating tab bar
          contentContainerStyle={{ paddingBottom: 140, paddingHorizontal: 16 }}
          numColumns={2}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          showsVerticalScrollIndicator={false}
          refreshing={loading}
          onRefresh={loadItems}
          ListEmptyComponent={
            <View className="flex-1 items-center justify-center py-20">
              <Text className="text-gray-500 text-lg">No items found</Text>
            </View>
          }
        />
      
      {loading && items.length === 0 && (
         <View className="absolute inset-0 justify-center items-center bg-dark z-50">
           <ActivityIndicator size="large" color="#3AC9FA" />
         </View>
      )}

    </SafeAreaView>
  );
};

export default HomeScreen;
