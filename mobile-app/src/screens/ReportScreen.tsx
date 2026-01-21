import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { createItem, uploadImage } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ReportScreen = () => {
  // REMOVED useNavigation for debugging
  console.log("Rendering ReportScreen - V3 (Hook disabled)");

  const [type, setType] = useState<'found' | 'lost'>('found');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (!title || !category || !location || (type === 'found' && !imageUri)) {
        Alert.alert('Missing Fields', 'Please fill in all required fields. Image is mandatory for found items.');
        return;
    }

    setLoading(true);
    try {
        let uploadedImageUrl = '';
        if (imageUri) {
            uploadedImageUrl = await uploadImage(imageUri);
        }

        const newItem = {
            title,
            category,
            type,
            location,
            description,
            contactInfo,
            imageUrl: uploadedImageUrl,
            date: new Date(),
        };

        const createdItem = await createItem(newItem);
        
        const myItemsJson = await AsyncStorage.getItem('myItems');
        const myItems = myItemsJson ? JSON.parse(myItemsJson) : [];
        myItems.push(createdItem._id);
        await AsyncStorage.setItem('myItems', JSON.stringify(myItems));

        Alert.alert('Success', 'Item reported successfully!', [
            { text: 'OK', onPress: () => {
                resetForm();
                // navigation.navigate('Home'); // Disabled
            }}
        ]);

    } catch (error) {
        console.error(error);
        Alert.alert('Error', 'Failed to report item. Please try again.');
    } finally {
        setLoading(false);
    }
  };

  const resetForm = () => {
      setTitle('');
      setCategory('');
      setLocation('');
      setDescription('');
      setContactInfo('');
      setImageUri(null);
      setType('found');
  };

  // Using only standard style prop, NO className for this test
  return (
    <SafeAreaView className="flex-1 bg-dark">
      <ScrollView className="px-4" contentContainerStyle={{ paddingBottom: 100 }}>
        <Text className="text-2xl font-bold text-white mb-6 mt-4">Report an Item</Text>

        <View className="flex-row bg-card p-1 rounded-xl mb-6">
            <TouchableOpacity 
                className={`flex-1 py-3 rounded-lg ${type === 'found' ? 'bg-primary' : 'bg-transparent'}`}
                onPress={() => setType('found')}
            >
                <Text className={`text-center font-bold ${type === 'found' ? 'text-white' : 'text-gray-400'}`}>I FOUND AN ITEM</Text>
            </TouchableOpacity>
            <TouchableOpacity 
                className={`flex-1 py-3 rounded-lg ${type === 'lost' ? 'bg-secondary' : 'bg-transparent'}`}
                onPress={() => setType('lost')}
            >
                <Text className={`text-center font-bold ${type === 'lost' ? 'text-white' : 'text-gray-400'}`}>I LOST AN ITEM</Text>
            </TouchableOpacity>
        </View>

        <View className="space-y-4">
            <View>
                <Text className="text-gray-300 font-medium mb-1 ml-1">Item Name *</Text>
                <TextInput 
                    className="bg-card border border-gray-700 rounded-xl px-4 py-3 text-white"
                    placeholder="e.g. Blue Wallet"
                    placeholderTextColor="#6B7280"
                    value={title}
                    onChangeText={setTitle}
                />
            </View>

            <View className="mt-4">
                <Text className="text-gray-300 font-medium mb-1 ml-1">Category *</Text>
                <TextInput 
                    className="bg-card border border-gray-700 rounded-xl px-4 py-3 text-white"
                    placeholder="e.g. Electronics, ID Card"
                    placeholderTextColor="#6B7280"
                    value={category}
                    onChangeText={setCategory}
                />
            </View>

            <View className="mt-4">
                <Text className="text-gray-300 font-medium mb-1 ml-1">Location *</Text>
                <TextInput 
                    className="bg-card border border-gray-700 rounded-xl px-4 py-3 text-white"
                    placeholder={type === 'found' ? "Where did you find it?" : "Where did you lose it?"}
                    placeholderTextColor="#6B7280"
                    value={location}
                    onChangeText={setLocation}
                />
            </View>

            <View className="mt-4">
                <Text className="text-gray-300 font-medium mb-1 ml-1">Date</Text>
                <View className="bg-card border border-gray-700 rounded-xl px-4 py-3">
                    <Text className="text-gray-400">{new Date().toLocaleDateString()} (Today)</Text>
                </View>
            </View>

            <View className="mt-4">
                <Text className="text-gray-300 font-medium mb-1 ml-1">Description</Text>
                <TextInput 
                    className="bg-card border border-gray-700 rounded-xl px-4 py-3 text-white h-24"
                    placeholder="Provide more details..."
                    placeholderTextColor="#6B7280"
                    multiline
                    textAlignVertical="top"
                    value={description}
                    onChangeText={setDescription}
                />
            </View>
            
             <View className="mt-4">
                <Text className="text-gray-300 font-medium mb-1 ml-1">Contact Info (Optional)</Text>
                <TextInput 
                    className="bg-card border border-gray-700 rounded-xl px-4 py-3 text-white"
                    placeholder="Phone or Email"
                    placeholderTextColor="#6B7280"
                    value={contactInfo}
                    onChangeText={setContactInfo}
                />
            </View>

            <View className="mt-4">
                <Text className="text-gray-300 font-medium mb-2">Image {type === 'found' && '*'}</Text>
                <TouchableOpacity onPress={pickImage} className="border-2 border-dashed border-gray-700 rounded-xl h-40 justify-center items-center bg-card">
                    {imageUri ? (
                        <Image source={{ uri: imageUri }} className="w-full h-full rounded-xl" resizeMode="cover" />
                    ) : (
                        <View className="items-center">
                            <Text className="text-gray-500 text-2xl mb-1">+</Text>
                            <Text className="text-gray-500">Tap to upload image</Text>
                        </View>
                    )}
                </TouchableOpacity>
            </View>
        </View>

        <TouchableOpacity 
            className={`mt-8 py-4 rounded-xl ${loading ? 'bg-gray-600' : 'bg-primary'} shadow-lg shadow-blue-500/20`}
            onPress={handleSubmit}
            disabled={loading}
        >
            {loading ? (
                <ActivityIndicator color="white" />
            ) : (
                <Text className="text-white text-center font-bold text-lg">Submit Report</Text>
            )}
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

export default ReportScreen;
